
from django.db import models
from django.conf import settings


class TouristPlace(models.Model):
    id = models.BigAutoField(
        auto_created=True,
        primary_key=True,
        serialize=False,
        verbose_name="ID"
    )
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
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="reviews",
        db_constraint=False
    )
    name = models.CharField(max_length=100)
    place = models.CharField(max_length=200)
    rating = models.PositiveSmallIntegerField()
    comment = models.TextField()
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.place}"


class Trip(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="trips",
        db_constraint=False
    )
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


class Favorite(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="favorites",
        db_constraint=False
    )
    place = models.ForeignKey(
        TouristPlace,
        on_delete=models.CASCADE,
        related_name="favorites",
        db_constraint=False
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "place"],
                name="unique_user_favorite_place"
            )
        ]

    def __str__(self):
        return f"{self.user} - {self.place.name}"
