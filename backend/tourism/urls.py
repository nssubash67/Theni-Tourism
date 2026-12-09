
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    UserCountView,
    ReviewViewSet,
    TripViewSet,
    FavoriteViewSet,
    TouristPlaceViewSet,
    RegisterView,
    LoginView,
    LogoutView,
)

router = DefaultRouter()

router.register(r'places', TouristPlaceViewSet)
router.register(r'reviews', ReviewViewSet)
router.register(r'trips', TripViewSet,basename='trip')
router.register(r'favorites', FavoriteViewSet, basename='favorite')


urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('users/count/', UserCountView.as_view(), name='user-count'),
    path('', include(router.urls)),
]
