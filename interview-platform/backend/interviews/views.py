from .models import QuestionBank
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Interview, Question, Answer
from .serializers import InterviewSerializer, QuestionSerializer, AnswerSerializer
from rest_framework.decorators import action
from django.utils import timezone


# Create your views here.


class InterviewViewSets(viewsets.ModelViewSet):
    serializer_class = InterviewSerializer
    permission_classes = [IsAuthenticated]

    def queryset(self):
        return Interview.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=["post"])
    def start(self, request, pk=None):
        interview = self.get_object()
        interview.status = "in_progress"
        interview.started_at = timezone.now()
        interview.save()
        return Response({"status": "interview started"})

    @action(detail=True, methods=["post"])
    def complete(self, request, pk=None):
        interview = self.get_object()
        interview.status = "completed"
        interview.completed_at = timezone.now()
        interview.save()
        return Response({"status": "Interview completed"})

    @action(detail=True, methods=["post"])
    def next_question(self, request, pk=None):
        interview = self.get_object()
        count = interview.question.count()

        # Get randon question from bank

        question_pool = QuestionBank.objects.fillter(
            role=interview.job_role, difficulty=interview.difficulty
        )

        question_text = question_pool.order_by("?").first()

        question = Question.objects.create(
            interview=interview,
            question_text=question_text.text,
            question_number=count + 1,
        )

        return Response(QuestionSerializer(question).data)


class AnswerViewSets(viewsets.ModelViewSet):
    serializer_class = AnswerSerializer
    permission_classes = [IsAuthenticated]

    def create(self, request, *args, **kwargs):
        question_id = request.data.get("question")
        question = Question.objects.get(id=question_id)

        # Verify user this own interview

        if question.interview.user != request.user:
            return Response({"error": "Unautheraized Access"}, status=403)

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)

        return Response(serializer.data, status=status.HTTP_201_CREATED)
