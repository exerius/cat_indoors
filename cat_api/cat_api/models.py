from django.contrib.auth.models import User
from django.db import models
from django.utils.translation import gettext_lazy as _


class Hair(models.TextChoices):
    SHORT = "S", _("Short")
    LONG = "L", _("Long")
    HAIRLESS = "H", _("Hairless")
    CURLY = "C", _("Curly")

class Cat(models.Model):
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='cats', verbose_name="Владелец")
    name = models.CharField(max_length=255, verbose_name="Имя")
    breed = models.CharField(max_length=100, verbose_name="Порода")
    hair_type = models.CharField(max_length=1, choices=Hair, default=Hair.SHORT, verbose_name="Тип шерсти")
    birth_date = models.DateField(verbose_name="Дата рождения")