import sys
import unittest
from pathlib import Path
from unittest.mock import Mock, patch
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from review_analysis import AspectBasedSentimentAnalysis
from top_words import AspectBasedSentimentAnalysis as CommonTerms
from maps_api import get_nearby_restaurants, get_restaurant_details

class AnalysisTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.analyzer = AspectBasedSentimentAnalysis(['Food', 'Service', 'Cleanliness'])

    def test_sentiment_retains_negation_and_matches_lemmas(self):
        scores = self.analyzer.analyze_sentiment('The food was wonderful. The services were terrible.')
        self.assertGreater(scores['Food'], 0)
        self.assertLess(scores['Service'], 0)
        self.assertEqual(scores['Cleanliness'], 0)
        self.assertLess(self.analyzer.analyze_sentiment('The food was not good.')['Food'], 0)

    def test_common_terms_normalize_case_and_plural(self):
        terms = CommonTerms([]).extract_popular_terms([{'text': 'Pizzas pizza PIZZA! and the tables.'}], top_n=1)
        self.assertEqual(terms, ['pizza'])

    @patch('maps_api.requests.get')
    def test_places_denial_is_reported(self, request):
        request.return_value = Mock(json=lambda: {'status': 'REQUEST_DENIED', 'error_message': 'Key denied'})
        with self.assertRaisesRegex(RuntimeError, 'Key denied'):
            get_nearby_restaurants('test-key', '0,0')
        self.assertEqual(request.call_args.kwargs['timeout'], 20)

    @patch('maps_api.requests.get')
    def test_empty_search_is_valid(self, request):
        request.return_value = Mock(json=lambda: {'status': 'ZERO_RESULTS'})
        self.assertEqual(get_nearby_restaurants('test-key', '0,0'), [])

    @patch('maps_api.requests.get')
    def test_details_request_includes_rating(self, request):
        request.return_value = Mock(json=lambda: {'status': 'OK', 'result': {'rating': 4.2}})
        self.assertEqual(get_restaurant_details('test-key', 'place')['rating'], 4.2)
        self.assertIn('rating', request.call_args.kwargs['params']['fields'].split(','))

if __name__ == '__main__':
    unittest.main()
