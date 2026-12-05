
from django.db import models


class TouristPlace(models.Model):
    name = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    description = models.TextField()
    image = models.URLField(blank=True)
    entry_fee = models.DecimalField(
        max_digits=8,
        decimal_places=2,
        default=0
    )
    best_time_to_visit = models.CharField(
        max_length=200,
        blank=True
    )

    def __str__(self):
        return self.name


class Review(models.Model):
    name = models.CharField(max_length=100)
    place = models.CharField(max_length=200)
    rating = models.PositiveSmallIntegerField()
    comment = models.TextField()
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.place}"

class Trip(models.Model):
    place = models.CharField(max_length=200)
    date = models.DateField()
    days = models.PositiveIntegerField()
    persons = models.PositiveIntegerField()
    budget = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    def __str__(self):
        return f"{self.place} - {self.date}"
