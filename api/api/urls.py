from django.urls import path

from . import views

urlpatterns = [
    path("hello", views.hello),
    path("ticker/info/<str:ticker>", views.tickerInfo),
    path("ticker/news/<str:ticker>", views.tickerNews),
    path("companies", views.list),
    path("economy", views.economy),
    path("debt", views.debt),
    path("ticker/history/<str:ticker>/<str:period>", views.tickerHistory),
]
