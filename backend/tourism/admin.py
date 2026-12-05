from django.contrib import admin
from .models import TouristPlace


@admin.register(TouristPlace)
class TouristPlaceAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'location',
        'entry_fee',
        'best_time_to_visit',
    )
    search_fields = ('name', 'location')
