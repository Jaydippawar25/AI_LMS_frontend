import api from "../api/axios";

export const getCourses = () => api.get("/courses");

export const getCourseById = (id) => api.get(`/courses/${id}`);

export const getCourseLessons = (id) => api.get(`/courses/${id}/lessons`);

export const getCourseResources = (id) => api.get(`/courses/${id}/resources`);

export const getCourseProgress = (id) => api.get(`/courses/${id}/progress`);

export const completeLesson = (lessonId) =>
  api.post(`/progress/lesson/${lessonId}/complete`);

export const getCompletedLessons = () => api.get("/progress/completed");
