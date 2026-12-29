from django.urls import path
from .views import predict_prices

urlpatterns = [
    path("predict/", predict_prices, name="predict_prices"),
]