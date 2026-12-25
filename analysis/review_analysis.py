import nltk
import spacy
import demoji
import unidecode
from nltk.sentiment import SentimentIntensityAnalyzer
from nltk.tokenize import sent_tokenize, word_tokenize
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer

class AspectBasedSentimentAnalysis:
    def __init__(self, aspects):
        self.aspects = aspects
        self.sia = SentimentIntensityAnalyzer()
        self.nlp = None
        self.stop_words = set(stopwords.words('english'))
        self.stemmer = PorterStemmer()
        self.lemmatizer = WordNetLemmatizer()

    def preprocess_text(self, text):
        # Unicode normalization and handling emojis
        text = unidecode.unidecode(text)
        text = demoji.replace_with_desc(text)

        # Tokenization
        tokens = word_tokenize(text.lower())

        # Removing stop words
        tokens = [token for token in tokens if token.lower() not in self.stop_words]

        # Stemming and lemmatization
        stemmed_tokens = [self.stemmer.stem(token) for token in tokens]
        lemmatized_tokens = [self.lemmatizer.lemmatize(token) for token in tokens]

        return lemmatized_tokens  # You can choose between stemmed_tokens and lemmatized_tokens

    def word_similarity(self, word1, word2):
        # Use spaCy to get word embeddings and calculate similarity
        if self.nlp is None:
            self.nlp = spacy.load("en_core_web_lg")
        token1 = self.nlp(word1)
        token2 = self.nlp(word2)
        # print(token1.similarity(token2))
        return token1.similarity(token2)

    def analyze_sentiment(self, review):
        sentences = sent_tokenize(review)
        aspect_sentiments = {aspect: [] for aspect in self.aspects}

        for sentence in sentences:
            for aspect in self.aspects:
                # Match normalized aspect tokens; score the original sentence to retain negation.
                sentence_tokens = self.preprocess_text(sentence)
                aspect_tokens = self.preprocess_text(aspect)
                if aspect_tokens and all(token in sentence_tokens for token in aspect_tokens):
                    sentiment_score = self.sia.polarity_scores(sentence)['compound']
                    aspect_sentiments[aspect].append(sentiment_score)

        aspect_avg_sentiments = {aspect: sum(scores) / len(scores) if scores else 0
                                 for aspect, scores in aspect_sentiments.items()}

        return aspect_avg_sentiments

_analyzer = None

def input_reviews(review):
    global _analyzer
    aspects = ["Food", "Service", "Ambiance", "Value for Money", "Cleanliness",
            "Wait", "Accessibility", "Atmosphere", "Variety", "Experience"]

    if _analyzer is None:
        _analyzer = AspectBasedSentimentAnalysis(aspects)
    absa = _analyzer

    sentiment_scores = absa.analyze_sentiment(review)
    print("\nReview: {}".format(review))
    for aspect, score in sentiment_scores.items():
        print("{}: {}".format(aspect, score))
    return sentiment_scores
