"""
EmoTrack: Real-Time Emotion Detection Platform
================================================

Script para entrenar el modelo Logistic Regression en el dataset
de emociones en tweets y generar datos para la app frontend.

Author: Tu nombre aquí
Dataset: tweet_emotions.csv (16,940 tweets)
Target: 13 emotion classes

Ejecución:
    python train_emotrack.py --data tweet_emotions.csv --output model.pkl
"""

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import re
import string
import pickle
import json
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score, 
    confusion_matrix, 
    classification_report,
    f1_score
)

import argparse
from datetime import datetime
import warnings
warnings.filterwarnings('ignore')


class EmoTrackTrainer:
    """Trainer for EmoTrack emotion detection model"""
    
    def __init__(self, data_path=None):
        self.df = None
        self.X_train = None
        self.X_test = None
        self.y_train = None
        self.y_test = None
        self.vectorizer = None
        self.model = None
        self.results = {}
        
        if data_path:
            self.load_data(data_path)
    
    def load_data(self, path):
        """Load and display basic info about the dataset"""
        print("\n" + "="*60)
        print("📚 LOADING DATA")
        print("="*60)
        
        try:
            self.df = pd.read_csv(path)
            print(f"✅ Data loaded successfully: {self.df.shape[0]} tweets")
            print(f"\nColumns: {list(self.df.columns)}")
            print(f"\nFirst 3 rows:")
            print(self.df.head(3))
            print(f"\nSentiment distribution:")
            print(self.df['sentiment'].value_counts())
        except Exception as e:
            print(f"❌ Error loading data: {e}")
            raise
    
    def clean_text(self, texto):
        """Clean tweet text"""
        texto = str(texto).lower()
        texto = re.sub('https?://\S+|www\.\S+', '', texto)  # URLs
        texto = re.sub(r'@\w+', '', texto)  # Menciones
        texto = re.sub('[%s]' % re.escape(string.punctuation), '', texto)
        texto = re.sub('\s+', ' ', texto).strip()  # Espacios extras
        return texto
    
    def preprocess(self):
        """Clean and prepare data"""
        print("\n" + "="*60)
        print("🧹 PREPROCESSING")
        print("="*60)
        
        print("Cleaning text...")
        self.df['clean_text'] = self.df['content'].apply(self.clean_text)
        
        print(f"✅ Cleaned text sample:")
        print(f"   Original: {self.df['content'].iloc[0][:80]}")
        print(f"   Cleaned:  {self.df['clean_text'].iloc[0][:80]}")
        
        print("\n" + "-"*60)
        print("Splitting data (80/20)...")
        X = self.df['clean_text'].astype(str)
        y = self.df['sentiment']
        
        self.X_train, self.X_test, self.y_train, self.y_test = train_test_split(
            X, y, test_size=0.2, random_state=42, stratify=y
        )
        
        print(f"✅ Train set: {len(self.X_train)} tweets")
        print(f"✅ Test set:  {len(self.X_test)} tweets")
    
    def vectorize(self, max_features=5000):
        """Convert text to TF-IDF vectors"""
        print("\n" + "="*60)
        print("🔢 VECTORIZATION (TF-IDF)")
        print("="*60)
        
        print(f"Vectorizing with TF-IDF (max_features={max_features})...")
        self.vectorizer = TfidfVectorizer(max_features=max_features)
        
        X_train_tfidf = self.vectorizer.fit_transform(self.X_train)
        X_test_tfidf = self.vectorizer.transform(self.X_test)
        
        print(f"✅ Train matrix shape: {X_train_tfidf.shape}")
        print(f"   (tweets × features)")
        print(f"✅ Test matrix shape:  {X_test_tfidf.shape}")
        
        return X_train_tfidf, X_test_tfidf
    
    def train_logistic_regression(self, X_train_tfidf):
        """Train Logistic Regression model"""
        print("\n" + "="*60)
        print("🤖 TRAINING: LOGISTIC REGRESSION")
        print("="*60)
        
        print("Training model...")
        import time
        start = time.time()
        
        self.model = LogisticRegression(max_iter=1000, random_state=42)
        self.model.fit(X_train_tfidf, self.y_train)
        
        training_time = time.time() - start
        print(f"✅ Training completed in {training_time:.2f}s")
        
        return self.model
    
    def evaluate(self, X_test_tfidf, model=None):
        """Evaluate model performance"""
        if model is None:
            model = self.model
        
        print("\n" + "="*60)
        print("📊 EVALUATION")
        print("="*60)
        
        y_pred = model.predict(X_test_tfidf)
        accuracy = accuracy_score(self.y_test, y_pred)
        f1 = f1_score(self.y_test, y_pred, average='weighted')
        
        print(f"\n✅ ACCURACY: {accuracy:.1%}")
        print(f"✅ F1-SCORE: {f1:.4f}")
        print(f"   (Baseline random: {1/len(self.df['sentiment'].unique()):.1%})")
        
        print(f"\nClassification Report:")
        print(classification_report(self.y_test, y_pred, digits=3))
        
        cm = confusion_matrix(self.y_test, y_pred)
        return {
            'accuracy': accuracy,
            'f1': f1,
            'confusion_matrix': cm,
            'predictions': y_pred
        }
    
    def get_top_features(self, emotion, top_n=10):
        """Get top words for each emotion"""
        feature_names = np.array(self.vectorizer.get_feature_names_out())
        emotion_idx = list(self.model.classes_).index(emotion)
        coef = self.model.coef_[emotion_idx]
        
        top_indices = np.argsort(coef)[-top_n:][::-1]
        return feature_names[top_indices], coef[top_indices]
    
    def save_model(self, path='emotrack_model.pkl'):
        """Save trained model and vectorizer"""
        print("\n" + "="*60)
        print("💾 SAVING MODEL")
        print("="*60)
        
        model_data = {
            'model': self.model,
            'vectorizer': self.vectorizer,
            'classes': self.model.classes_,
            'training_date': datetime.now().isoformat(),
            'accuracy': self.results.get('accuracy', 0),
        }
        
        with open(path, 'wb') as f:
            pickle.dump(model_data, f)
        
        print(f"✅ Model saved to {path}")
        return path
    
    def generate_app_data(self, output_path='emotrack_data.json'):
        """Generate JSON data for frontend app"""
        print("\n" + "="*60)
        print("📤 GENERATING APP DATA")
        print("="*60)
        
        # Emotion distribution
        emotion_dist = self.df['sentiment'].value_counts().to_dict()
        
        # Top features per emotion
        top_features_dict = {}
        for emotion in self.model.classes_:
            words, scores = self.get_top_features(emotion, top_n=5)
            top_features_dict[emotion] = [
                {'word': w, 'score': float(s)} 
                for w, s in zip(words, scores)
            ]
        
        app_data = {
            'metadata': {
                'model_type': 'LogisticRegression',
                'dataset_size': len(self.df),
                'training_date': datetime.now().isoformat(),
                'accuracy': float(self.results.get('accuracy', 0)),
                'f1_score': float(self.results.get('f1', 0)),
            },
            'emotion_distribution': emotion_dist,
            'top_features': top_features_dict,
            'classes': list(self.model.classes_),
        }
        
        with open(output_path, 'w') as f:
            json.dump(app_data, f, indent=2)
        
        print(f"✅ App data saved to {output_path}")
        return app_data
    
    def full_pipeline(self, data_path, output_model='emotrack_model.pkl', 
                      output_data='emotrack_data.json'):
        """Run complete training pipeline"""
        print("\n" + "█"*60)
        print("█ EMOTRACK: COMPLETE TRAINING PIPELINE")
        print("█"*60)
        
        self.load_data(data_path)
        self.preprocess()
        X_train_tfidf, X_test_tfidf = self.vectorize()
        self.train_logistic_regression(X_train_tfidf)
        self.results = self.evaluate(X_test_tfidf)
        self.save_model(output_model)
        self.generate_app_data(output_data)
        
        print("\n" + "█"*60)
        print("█ ✅ TRAINING COMPLETE!")
        print("█"*60)
        print(f"\n📊 Summary:")
        print(f"   Model Accuracy: {self.results['accuracy']:.1%}")
        print(f"   F1-Score: {self.results['f1']:.4f}")
        print(f"   Model saved: {output_model}")
        print(f"   App data saved: {output_data}")
        print(f"\n🚀 Your EmoTrack app is ready!")


def main():
    parser = argparse.ArgumentParser(
        description='Train EmoTrack emotion detection model'
    )
    parser.add_argument(
        '--data', 
        default='tweet_emotions.csv',
        help='Path to tweet_emotions.csv'
    )
    parser.add_argument(
        '--output',
        default='emotrack_model.pkl',
        help='Output path for trained model'
    )
    parser.add_argument(
        '--app-data',
        default='emotrack_data.json',
        help='Output path for app JSON data'
    )
    
    args = parser.parse_args()
    
    # Check if data file exists
    if not Path(args.data).exists():
        print(f"\n❌ ERROR: Dataset not found at {args.data}")
        print("\nTo run this script, you need tweet_emotions.csv")
        print("Expected format:")
        print("  tweet_id, sentiment, content")
        print("  123, joy, 'Great day today!'")
        return
    
    # Run training
    trainer = EmoTrackTrainer()
    trainer.full_pipeline(args.data, args.output, args.app_data)


if __name__ == '__main__':
    main()
