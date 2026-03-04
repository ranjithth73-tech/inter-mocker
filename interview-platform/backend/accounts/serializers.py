from rest_framework import serializers
from .models import User


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only = True)


    class Meta:
        model = User
        fields = ['id', 'email', 'full_name', 'password']

    def create(self, validated_data):
        # Automatically use email as username if not provided
        if 'username' not in validated_data or not validated_data['username']:
            validated_data['username'] = validated_data['email']
            
        user = User.objects.create_user(**validated_data)
        return user
            