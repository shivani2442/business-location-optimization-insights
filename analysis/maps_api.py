import os
import requests
import matplotlib.pyplot as plt
import string
from collections import Counter
from review_analysis import input_reviews
from top_words import get_top_words
from nltk.corpus import stopwords

def get_nearby_restaurants(api_key, location, radius=10, keyword='restaurant'):
    base_url = 'https://maps.googleapis.com/maps/api/place/nearbysearch/json'

    params = {
        'key': api_key,
        'location': location,
        'radius': radius,
        'keyword': keyword
    }

    response = requests.get(base_url, params=params, timeout=20)
    response.raise_for_status()
    payload = response.json()
    if payload.get('status') not in ('OK', 'ZERO_RESULTS'):
        raise RuntimeError(payload.get('error_message') or payload.get('status', 'Unknown Places error'))
    results = payload.get('results', [])

    return results

def get_restaurant_details(api_key, place_id):
    base_url = 'https://maps.googleapis.com/maps/api/place/details/json'

    params = {
        'key': api_key,
        'place_id': place_id,
        'fields': 'name,formatted_address,price_level,types,rating,user_ratings_total,reviews'
    }

    response = requests.get(base_url, params=params, timeout=20)
    response.raise_for_status()
    payload = response.json()
    if payload.get('status') != 'OK':
        raise RuntimeError(payload.get('error_message') or payload.get('status', 'Unknown Places error'))
    details = payload.get('result', {})

    return details

def plot_price_distribution(data):
    prices = [item['price_level'] if 'price_level' in item else 0 for item in data]
    plt.hist(prices, bins=range(6), align='left', rwidth=0.8)
    plt.xlabel('Price Level')
    plt.ylabel('Number of Restaurants')
    plt.title('Distribution of Price Levels')
    plt.show()

def plot_rating_distribution(data):
    ratings = [item.get('rating', 0) for item in data]
    plt.hist(ratings, bins=[0, 1, 2, 3, 4, 5], align='left', rwidth=0.8)
    plt.xlabel('Rating')
    plt.ylabel('Number of Restaurants')
    plt.title('Distribution of Ratings')
    plt.show()

def plot_keyword_frequency(data):
    reviews = [item.get('reviews', []) for item in data if 'reviews' in item]

    keywords = []

    for review_set in reviews:
        for review in review_set:
            # Check if 'keywords' field is present in the review
            if 'text' in review:
                text = review['text'].lower()
                # Tokenize the text into words
                words = text.translate(str.maketrans('', '', string.punctuation)).split()
                # Exclude common stop words
                stop_words = set(stopwords.words('english'))
                filtered_words = [word for word in words if word not in stop_words]
                keywords.extend(filtered_words)

    if keywords:
        keyword_counts = Counter(keywords)

        # Exclude common words with low informative value
        excluded_words = set(['restaurant', 'place', 'food', 'good', 'great', 'like', 'time', 'service'])
        keyword_counts = {word: count for word, count in keyword_counts.items() if word not in excluded_words}

        sorted_keywords = sorted(keyword_counts.items(), key=lambda x: x[1], reverse=True)[:10]

        plt.barh(range(len(sorted_keywords)), [count for keyword, count in sorted_keywords], align='center')
        plt.yticks(range(len(sorted_keywords)), [keyword for keyword, count in sorted_keywords])
        plt.xlabel('Frequency')
        plt.ylabel('Keyword')
        plt.title('Top 10 Keywords in Reviews (Excluding Common Words)')
        plt.show()
    else:
        print("No keyword data available.")

def extract_aspects_from_reviews(reviews):
    for review in reviews:
        input_reviews(review.get('text', ''))
    get_top_words(reviews)
    # input_reviews(reviews[0]['text'])

def main():
    api_key = os.environ.get('GOOGLE_MAPS_API_KEY')
    if not api_key:
        raise SystemExit('Set GOOGLE_MAPS_API_KEY before collecting restaurant data.')

    # Replace with the latitude and longitude of the desired location
    location = '19.107593736965146, 72.83721035276821'

    # Set the radius for nearby search (in meters)
    radius = 10

    # Get a list of nearby restaurants
    restaurants = get_nearby_restaurants(api_key, location, radius)

    # Create a list to store restaurant details
    restaurant_details = []

    for restaurant in restaurants:
        print(f"Fetching details for {restaurant['name']}...")
        place_id = restaurant['place_id']
        details = get_restaurant_details(api_key, place_id)

        # Append details to the list
        restaurant_details.append(details)

        # Print basic information
        print(f"\n{details.get('name', 'N/A')}\nAddress: {details.get('formatted_address', 'N/A')}\n"
              f"Price Level: {details.get('price_level', 'N/A')}\nTypes: {', '.join(details.get('types', []))}")

        # Extract and print review summaries
        reviews = details.get('reviews', [])
        extract_aspects_from_reviews(reviews = reviews)

if __name__ == "__main__":
    main()
