from rest_framework.viewsets import ModelViewSet
from django.db import models
from django.conf import settings


# Create your models here.


class Interview(models.Model):
    DIFICALTY_CHOICES = [
        ("easy", "Easy"),
        ("medium", "Medium"),
        ("hard", "Hard"),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    job_role = models.CharField(max_length=250)
    difficulty = models.CharField(max_length=20, choices=DIFICALTY_CHOICES)
    duration = models.IntegerField(default=30)
    created_at = models.DateTimeField(auto_now_add=True)
    started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    status = models.CharField(max_length=20, default="pending")

    class Meta:
        ordering = ["-created_at"]


class Question(models.Model):
    interview = models.ForeignKey(Interview, on_delete=models.CASCADE)
    question_text = models.TextField()
    question_number = models.IntegerField()
    asked_at = models.DateTimeField(auto_now_add=True)


class Answer(models.Model):
    question = models.OneToOneField(Question, on_delete=models.CASCADE)
    answer_text = models.TextField()
    audio_file = models.FileField(upload_to="answers/audio/", null=True, blank=True)
    video_file = models.FileField(upload_to="answers/video/", null=True, blank=True)
    answered_at = models.DateTimeField(auto_now_add=True)
    ai_feedback = models.TextField(blank=True)
    score = models.IntegerField(null=True, blank=True)


class QuestionBank(models.Model):
    role = models.CharField(max_length=200)
    difficulty = models.CharField(
        max_length=20,
    )
    text = models.TextField()
    category = models.CharField(max_length=100, blank=True)
