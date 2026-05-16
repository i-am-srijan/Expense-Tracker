from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import *
#sinup Api
@csrf_exempt
def signup(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        fullname = data.get('FullName')
        email = data.get('Email')
        Password = data.get('Password')

        if UserDetail.objects.filter(Email=email).exists():
            return JsonResponse({'message': "Email is already registered"}, status=400)
        
        UserDetail.objects.create(FullName = fullname, Email=email, Password=Password)
        return JsonResponse({'message':"User Registration Sucessfully"}, status=201)
    
