
from rest_framework import serializers
from .models import TouristPlace
from .models import TouristPlace, Review,Trip

class TouristPlaceSerializer(serializers.ModelSerializer):
    class Meta:
        model = TouristPlace
        fields = "__all__"

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = "__all__"
        read_only_fields = ["date"]

class TripSerializer(serializers.ModelSerializer):
    class Meta:
        model = Trip
        fields = "__all__"