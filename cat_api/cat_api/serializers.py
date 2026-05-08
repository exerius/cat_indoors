from rest_framework import serializers
from .models import Cat
from django.contrib.auth import get_user_model, authenticate

User = get_user_model()

class CatSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cat
        fields = '__all__'
        read_only_fields = ['owner']

class RegistrationSerializer(serializers.Serializer):
    username = serializers.CharField(max_length=150, required=True)
    password = serializers.CharField(write_only=True, required=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True, required=True)

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("This login has been taken already!")
        return value

    def validate(self, data):
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError({"password_confirm": "Passwords do not match!"})
        return data

    def create(self, validated_data):
        validated_data.pop('password_confirm')
        return User.objects.create_user(**validated_data)

class LoginSerializer(serializers.Serializer):
    username = serializers.CharField(required=True)
    password = serializers.CharField(write_only=True, required=True)

    def validate(self, attrs):
        username = attrs.get('username')
        password = attrs.get('password')

        authenticated_user = authenticate(username=username, password=password)

        if authenticated_user is None:
            raise serializers.ValidationError({"password": "Wrong username or password"})

        if not authenticated_user.is_active:
            raise serializers.ValidationError({"detail": "Account has been blocked!"})

        attrs['user'] = authenticated_user
        return attrs