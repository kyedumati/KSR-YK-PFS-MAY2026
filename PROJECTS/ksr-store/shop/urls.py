from django.urls import path
from . import  views

urlpatterns = [ # is a combination of multiple paths
    path('', views.home, name='home'), # first argument path, second arguments refers the python function, last
    path('about/', views.about, name='about'),
    path('products/', views.product_list, name='product_list'),
]