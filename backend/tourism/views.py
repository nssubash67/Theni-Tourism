
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated,BasePermission
from rest_framework.authentication import TokenAuthentication
from rest_framework.authtoken.models import Token

from .models import TouristPlace,Review,Trip
from .serializers import TouristPlaceSerializer,ReviewSerializer,TripSerializer
from .auth_serializers import RegisterSerializer


class IsAdminOrReadOnly(BasePermission):
    """
    Anyone can view tourist places.
    Only admin users can add, edit or delete.
    """

    def has_permission(self, request, view):
        if request.method in ["GET", "HEAD", "OPTIONS"]:
            return True

        return (
            request.user
            and request.user.is_authenticated
            and request.user.is_staff
        )


class TouristPlaceViewSet(viewsets.ModelViewSet):
    queryset = TouristPlace.objects.all()
    serializer_class = TouristPlaceSerializer

    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAdminOrReadOnly]

class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all().order_by("-date")
    serializer_class = ReviewSerializer
    permission_classes = [AllowAny]

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            user = serializer.save()
            return Response({
                "message": "Registration successful!",
                "user": {
                    "id": user.id,
                    "full_name": user.first_name,
                    "email": user.email
                }
            }, status=status.HTTP_201_CREATED)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class TripViewSet(viewsets.ModelViewSet):
    queryset = Trip.objects.all().order_by("-date")
    serializer_class = TripSerializer
    permission_classes = [AllowAny]

class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email", "").strip().lower()
        password = request.data.get("password", "")

        user = authenticate(
            request,
            username=email,
            password=password
        )

        if user is not None:
            token, created = Token.objects.get_or_create(user=user)

            return Response({
                "message": "Login successful!",
                "token": token.key,
                "user": {
                    "id": user.id,
                    "full_name": user.first_name,
                    "email": user.email,
                    "is_staff": user.is_staff,
                    "is_superuser": user.is_superuser
                }
            })

        return Response(
            {"error": "Invalid email or password."},
            status=status.HTTP_400_BAD_REQUEST
        )


class LogoutView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.user.auth_token.delete()

        return Response({
            "message": "Logout successful!"
        })

class UserCountView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        total_users = User.objects.count()

        return Response({
            "total_users": total_users
        })
