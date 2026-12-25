import nltk
import demoji
import unidecode
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer
from collections import Counter


class AspectBasedSentimentAnalysis:
    def __init__(self, aspects):
        self.aspects = aspects
        self.stop_words = set(stopwords.words('english'))
        self.stop_words.update(['-', ',', '.', '!', "'s", "n"])  # Add additional terms to ignore
        self.stemmer = PorterStemmer()
        self.lemmatizer = WordNetLemmatizer()

    def preprocess_text(self, text):
        # Unicode normalization and handling emojis
        text = unidecode.unidecode(text)
        text = demoji.replace_with_desc(text)

        # Tokenization
        tokens = word_tokenize(text.lower())

        # Removing stop words and specified terms
        tokens = [token for token in tokens if token.isalpha() and token not in self.stop_words]

        # Lemmatization
        lemmatized_tokens = [self.lemmatizer.lemmatize(token) for token in tokens]

        return lemmatized_tokens

    def extract_popular_terms(self, reviews, top_n=10):
        all_words = []

        for review in reviews:
            preprocessed_review = self.preprocess_text(review['text'])
            all_words.extend(preprocessed_review)

        # Count word frequencies
        word_counts = Counter(all_words)

        # Get top N words
        popular_terms = [term for term, _ in word_counts.most_common(top_n)]

        return popular_terms

def get_top_words(reviews):
    aspects = ["Food Quality", "Customer Service", "Ambiance", "Value for Money", "Cleanliness",
               "Wait Time", "Accessibility", "Atmosphere", "Variety of Menu Options", "Overall Experience"]

    absa = AspectBasedSentimentAnalysis(aspects)

    popular_terms = absa.extract_popular_terms(reviews)

    print("Popular Terms in Reviews: {}".format(', '.join(popular_terms)))
