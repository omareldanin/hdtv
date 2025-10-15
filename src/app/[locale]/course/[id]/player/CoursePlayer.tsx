'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDownIcon, PlayIcon, PauseIcon, ChevronLeftIcon, ChevronRightIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

interface CoursePlayerProps {
  courseData: any;
  locale: string;
}

interface TestQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface LessonItem {
  id: number;
  title: string;
  duration: string;
  completed: boolean;
  type: 'video' | 'test';
  videoUrl?: string;
  testQuestions?: TestQuestion[];
}

interface CourseUnit {
  id: number;
  title: string;
  lessons: LessonItem[];
  expanded: boolean;
}

export default function CoursePlayer({ courseData, locale }: CoursePlayerProps) {
  const t = useTranslations();
  const isRTL = locale === 'ar';
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(15);
  const [showNotes, setShowNotes] = useState(false);
  const [currentLesson, setCurrentLesson] = useState<LessonItem | null>(null);
  const [showTest, setShowTest] = useState(false);
  const [testAnswers, setTestAnswers] = useState<{[key: number]: number}>({});
  const [testSubmitted, setTestSubmitted] = useState(false);
  
  // Mock curriculum data with videos and tests
  const [curriculum, setCurriculum] = useState<CourseUnit[]>([
    {
      id: 1,
      title: 'الوحدة الأولى: مقدمة في السياسات التأسيسية والإجرائية',
      lessons: [
        { 
          id: 1, 
          title: 'يوموج', 
          duration: '15:30', 
          completed: true, 
          type: 'video',
          videoUrl: '/mock-video-1.mp4'
        },
        { 
          id: 2, 
          title: 'مقدمة', 
          duration: '12:45', 
          completed: false, 
          type: 'video',
          videoUrl: '/mock-video-2.mp4'
        },
        { 
          id: 3, 
          title: 'اختبار الوحدة الأولى', 
          duration: '10:00', 
          completed: false, 
          type: 'test',
          testQuestions: [
            {
              id: 1,
              question: 'ما هي أهم مبادئ بدء المشروع؟',
              options: ['التخطيط الجيد', 'رأس المال الكبير', 'الخبرة السابقة', 'الحظ'],
              correctAnswer: 0
            },
            {
              id: 2,
              question: 'ما هو الشكل القانوني الأفضل للمشاريع الصغيرة؟',
              options: ['مؤسسة فردية', 'شركة مساهمة', 'شركة تضامن', 'شركة قابضة'],
              correctAnswer: 0
            },
            {
              id: 3,
              question: 'متى يجب إعداد خطة العمل؟',
              options: ['بعد بدء المشروع', 'قبل بدء المشروع', 'أثناء العمل', 'غير مهم'],
              correctAnswer: 1
            }
          ]
        },
      ],
      expanded: true,
    },
    {
      id: 2,
      title: 'الوحدة الثانية: إدارة مشروعك',
      lessons: [
        { 
          id: 4, 
          title: 'بناء مشروعك التقني', 
          duration: '18:20', 
          completed: false, 
          type: 'video',
          videoUrl: '/mock-video-3.mp4'
        },
        { 
          id: 5, 
          title: 'إدارة الفريق', 
          duration: '22:15', 
          completed: false, 
          type: 'video',
          videoUrl: '/mock-video-4.mp4'
        },
        { 
          id: 6, 
          title: 'اختبار الوحدة الثانية', 
          duration: '15:00', 
          completed: false, 
          type: 'test',
          testQuestions: [
            {
              id: 4,
              question: 'ما هي أهم صفات القائد الناجح؟',
              options: ['التواصل الفعال', 'السيطرة التامة', 'اتخاذ القرارات الفردية', 'تجنب المخاطر'],
              correctAnswer: 0
            },
            {
              id: 5,
              question: 'كيف تحفز فريق العمل؟',
              options: ['الرقابة المستمرة', 'التقدير والمكافآت', 'الضغط والتهديد', 'المنافسة الشديدة'],
              correctAnswer: 1
            }
          ]
        },
      ],
      expanded: false,
    },
    {
      id: 3,
      title: 'الوحدة الثالثة: تطبيق مهارات التطبيق العملي',
      lessons: [
        { 
          id: 7, 
          title: 'دعم مشروعك', 
          duration: '25:15', 
          completed: false, 
          type: 'video',
          videoUrl: '/mock-video-5.mp4'
        },
        { 
          id: 8, 
          title: 'التسويق والمبيعات', 
          duration: '20:30', 
          completed: false, 
          type: 'video',
          videoUrl: '/mock-video-6.mp4'
        },
        { 
          id: 9, 
          title: 'اختبار الوحدة الثالثة', 
          duration: '12:00', 
          completed: false, 
          type: 'test',
          testQuestions: [
            {
              id: 6,
              question: 'ما هي أفضل استراتيجية تسويقية للمشاريع الناشئة؟',
              options: ['التسويق الرقمي', 'الإعلانات التقليدية', 'التسويق الشفهي', 'كل ما سبق'],
              correctAnswer: 3
            }
          ]
        },
      ],
      expanded: false,
    },
    {
      id: 4,
      title: 'الوحدة الرابعة: دليل مشروعك النهائي',
      lessons: [
        { 
          id: 10, 
          title: 'تقييم الأداء', 
          duration: '15:45', 
          completed: false, 
          type: 'video',
          videoUrl: '/mock-video-7.mp4'
        },
        { 
          id: 11, 
          title: 'الاختبار النهائي', 
          duration: '20:00', 
          completed: false, 
          type: 'test',
          testQuestions: [
            {
              id: 7,
              question: 'ما هي أهم مؤشرات نجاح المشروع؟',
              options: ['الأرباح فقط', 'رضا العملاء فقط', 'الأرباح ورضا العملاء', 'حجم المبيعات فقط'],
              correctAnswer: 2
            },
            {
              id: 8,
              question: 'متى يجب تقييم أداء المشروع؟',
              options: ['في نهاية السنة', 'بشكل دوري', 'عند حدوث مشاكل', 'غير مهم'],
              correctAnswer: 1
            }
          ]
        },
        { 
          id: 12, 
          title: 'شهادة الدورة', 
          duration: '5:00', 
          completed: false, 
          type: 'video',
          videoUrl: '/mock-certificate.mp4'
        },
      ],
      expanded: false,
    },
  ]);

  // Initialize current lesson on component mount
  React.useEffect(() => {
    if (!currentLesson && curriculum.length > 0) {
      // Find the first non-completed lesson or first lesson
      const firstIncompleteLesson = curriculum
        .flatMap(unit => unit.lessons)
        .find(lesson => !lesson.completed) || curriculum[0].lessons[0];
      
      setCurrentLesson(firstIncompleteLesson);
    }
  }, [curriculum, currentLesson]);

  const toggleUnit = (unitId: number) => {
    setCurriculum(curr => 
      curr.map(unit => 
        unit.id === unitId 
          ? { ...unit, expanded: !unit.expanded }
          : unit
      )
    );
  };

  const selectLesson = (lesson: LessonItem) => {
    setCurrentLesson(lesson);
    setShowTest(lesson.type === 'test');
    setShowNotes(false);
    setTestAnswers({});
    setTestSubmitted(false);
  };

  const markLessonCompleted = (lessonId: number) => {
    setCurriculum(curr => 
      curr.map(unit => ({
        ...unit,
        lessons: unit.lessons.map(lesson => 
          lesson.id === lessonId 
            ? { ...lesson, completed: true }
            : lesson
        )
      }))
    );
    
    // Update progress
    const totalLessons = curriculum.flatMap(unit => unit.lessons).length;
    const completedLessons = curriculum.flatMap(unit => unit.lessons).filter(lesson => lesson.completed).length + 1;
    setProgress(Math.round((completedLessons / totalLessons) * 100));
  };

  const goToNextLesson = () => {
    if (!currentLesson) return;
    
    const allLessons = curriculum.flatMap(unit => unit.lessons);
    const currentIndex = allLessons.findIndex(lesson => lesson.id === currentLesson.id);
    
    if (currentIndex < allLessons.length - 1) {
      const nextLesson = allLessons[currentIndex + 1];
      selectLesson(nextLesson);
      
      // Auto-expand the unit containing the next lesson
      const unitContainingNextLesson = curriculum.find(unit => 
        unit.lessons.some(lesson => lesson.id === nextLesson.id)
      );
      
      if (unitContainingNextLesson && !unitContainingNextLesson.expanded) {
        toggleUnit(unitContainingNextLesson.id);
      }
    }
  };

  const goToPreviousLesson = () => {
    if (!currentLesson) return;
    
    const allLessons = curriculum.flatMap(unit => unit.lessons);
    const currentIndex = allLessons.findIndex(lesson => lesson.id === currentLesson.id);
    
    if (currentIndex > 0) {
      const previousLesson = allLessons[currentIndex - 1];
      selectLesson(previousLesson);
    }
  };

  const handleTestAnswer = (questionId: number, answerIndex: number) => {
    setTestAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const submitTest = () => {
    if (!currentLesson || !currentLesson.testQuestions) return;
    
    setTestSubmitted(true);
    
    // Calculate score
    const correctAnswers = currentLesson.testQuestions.filter(question => 
      testAnswers[question.id] === question.correctAnswer
    ).length;
    
    const score = (correctAnswers / currentLesson.testQuestions.length) * 100;
    
    // Mark as completed if score >= 70%
    if (score >= 70) {
      markLessonCompleted(currentLesson.id);
      setTimeout(() => {
        goToNextLesson();
      }, 3000);
    }
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <button className="text-gray-600 hover:text-gray-800">
                <ChevronDownIcon className="w-5 h-5" />
              </button>
              <h1 className="text-xl font-bold text-gray-800">HDTCON</h1>
            </div>
            <div className="text-sm text-gray-600">
              {currentLesson ? currentLesson.title : 'كيف تبدأ وتدير مشروعاً ناجحاً'}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Lesson Title */}
              <div className="p-4 border-b">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center">
                    <span className={`inline-block w-3 h-3 rounded-full mr-2 rtl:ml-2 rtl:mr-0 ${
                      currentLesson?.type === 'test' ? 'bg-orange-500' : 'bg-blue-500'
                    }`}></span>
                    {currentLesson ? currentLesson.title : 'الوحدة الأولى: يوموج'}
                  </h2>
                  <div className="flex items-center gap-2">
                    {currentLesson?.type === 'test' && (
                      <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                        اختبار
                      </span>
                    )}
                    {currentLesson?.completed && (
                      <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                </div>
              </div>

              {/* Content Area */}
              <div className="relative">
                {showTest && currentLesson?.type === 'test' ? (
                  /* Test Interface */
                  <div className="p-6">
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {currentLesson.title}
                      </h3>
                      <p className="text-gray-600">
                        أجب على جميع الأسئلة للحصول على درجة النجاح (70% أو أكثر)
                      </p>
                    </div>

                    {currentLesson.testQuestions?.map((question, qIndex) => (
                      <div key={question.id} className="mb-6 p-4 border rounded-lg">
                        <h4 className="font-semibold text-gray-800 mb-4">
                          {qIndex + 1}. {question.question}
                        </h4>
                        <div className="space-y-2">
                          {question.options.map((option, oIndex) => (
                            <label key={oIndex} className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${
                              testSubmitted 
                                ? oIndex === question.correctAnswer 
                                  ? 'bg-green-100 border-green-300' 
                                  : testAnswers[question.id] === oIndex 
                                    ? 'bg-red-100 border-red-300' 
                                    : 'bg-gray-50'
                                : testAnswers[question.id] === oIndex 
                                  ? 'bg-blue-100 border-blue-300' 
                                  : 'bg-gray-50 hover:bg-gray-100'
                            } border`}>
                              <input
                                type="radio"
                                name={`question-${question.id}`}
                                value={oIndex}
                                checked={testAnswers[question.id] === oIndex}
                                onChange={() => handleTestAnswer(question.id, oIndex)}
                                disabled={testSubmitted}
                                className="mr-3 rtl:ml-3 rtl:mr-0"
                              />
                              <span className="flex-1">{option}</span>
                              {testSubmitted && oIndex === question.correctAnswer && (
                                <CheckCircleIcon className="w-5 h-5 text-green-600" />
                              )}
                              {testSubmitted && testAnswers[question.id] === oIndex && oIndex !== question.correctAnswer && (
                                <XCircleIcon className="w-5 h-5 text-red-600" />
                              )}
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}

                    {testSubmitted ? (
                      <div className="text-center p-4">
                        {(() => {
                          const correctAnswers = currentLesson.testQuestions?.filter(question => 
                            testAnswers[question.id] === question.correctAnswer
                          ).length || 0;
                          const totalQuestions = currentLesson.testQuestions?.length || 0;
                          const score = Math.round((correctAnswers / totalQuestions) * 100);
                          const passed = score >= 70;
                          
                          return (
                            <div className={`p-4 rounded-lg ${passed ? 'bg-green-100' : 'bg-red-100'}`}>
                              <h4 className={`font-bold text-lg mb-2 ${passed ? 'text-green-800' : 'text-red-800'}`}>
                                {passed ? '🎉 تهانينا! لقد نجحت' : '😞 لم تنجح هذه المرة'}
                              </h4>
                              <p className={`${passed ? 'text-green-700' : 'text-red-700'}`}>
                                النتيجة: {correctAnswers}/{totalQuestions} ({score}%)
                              </p>
                              {passed && (
                                <p className="text-green-700 mt-2">
                                  سيتم الانتقال للدرس التالي خلال 3 ثوانٍ...
                                </p>
                              )}
                            </div>
                          );
                        })()}
                      </div>
                    ) : (
                      <div className="text-center">
                        <button
                          onClick={submitTest}
                          disabled={!currentLesson?.testQuestions?.every(q => testAnswers[q.id] !== undefined)}
                          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-medium transition-colors"
                        >
                          إرسال الإجابات
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Video Player */
                  <div>
                    <div className="relative bg-black aspect-video">
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-600 to-yellow-800 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                            {isPlaying ? (
                              <PauseIcon className="w-12 h-12 text-white" />
                            ) : (
                              <PlayIcon className="w-12 h-12 text-white ml-1" />
                            )}
                          </div>
                          <p className="text-white text-sm">مقطع فيديو تعليمي</p>
                        </div>
                      </div>

                      {/* Video Controls */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4">
                        <div className="flex items-center space-x-4 rtl:space-x-reverse">
                          <button 
                            onClick={togglePlayPause}
                            className="text-white hover:text-yellow-300 transition-colors"
                          >
                            {isPlaying ? (
                              <PauseIcon className="w-6 h-6" />
                            ) : (
                              <PlayIcon className="w-6 h-6" />
                            )}
                          </button>
                          <div className="flex-1 bg-white/20 rounded-full h-1">
                            <div 
                              className="bg-yellow-400 h-1 rounded-full transition-all duration-300"
                              style={{ width: `25%` }}
                            ></div>
                          </div>
                          <span className="text-white text-sm">{currentLesson?.duration || '05:30'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="p-4 flex gap-3">
                      <button 
                        onClick={() => setShowNotes(!showNotes)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                      >
                        إظهار الملاحظات
                      </button>
                      <button 
                        onClick={() => markLessonCompleted(currentLesson?.id || 0)}
                        className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                      >
                        تم الانتهاء
                      </button>
                    </div>

                    {/* Notes Section */}
                    {showNotes && (
                      <div className="p-4 border-t bg-gray-50">
                        <h3 className="font-semibold text-gray-800 mb-2">ملاحظات الدرس</h3>
                        <p className="text-gray-600 text-sm">
                          هنا يمكنك كتابة ملاحظاتك حول هذا الدرس أو مراجعة الملاحظات المحفوظة سابقاً.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation Controls */}
              <div className="p-4 border-t bg-gray-50 flex justify-between items-center">
                <button
                  onClick={goToPreviousLesson}
                  disabled={!currentLesson || curriculum.flatMap(u => u.lessons).findIndex(l => l.id === currentLesson.id) === 0}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 text-gray-700 rounded-lg transition-colors"
                >
                  {isRTL ? <ChevronRightIcon className="w-4 h-4" /> : <ChevronLeftIcon className="w-4 h-4" />}
                  الدرس السابق
                </button>
                
                <div className="text-center">
                  <span className="text-sm text-gray-600">
                    {currentLesson ? `${curriculum.flatMap(u => u.lessons).findIndex(l => l.id === currentLesson.id) + 1}` : '1'} من {curriculum.flatMap(u => u.lessons).length}
                  </span>
                </div>
                
                <button
                  onClick={goToNextLesson}
                  disabled={!currentLesson || curriculum.flatMap(u => u.lessons).findIndex(l => l.id === currentLesson.id) === curriculum.flatMap(u => u.lessons).length - 1}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-100 disabled:text-gray-400 text-white rounded-lg transition-colors"
                >
                  الدرس التالي
                  {isRTL ? <ChevronLeftIcon className="w-4 h-4" /> : <ChevronRightIcon className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Curriculum Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg">
              {/* Progress Header */}
              <div className="p-4 border-b">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">التقدم</span>
                  <span className="text-lg font-bold text-blue-600">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Curriculum */}
              <div className="p-4">
                <h3 className="font-bold text-gray-800 mb-4">محتوى الدورة</h3>
                
                <div className="space-y-2">
                  {curriculum.map((unit) => (
                    <div key={unit.id} className="border rounded-lg">
                      <button
                        onClick={() => toggleUnit(unit.id)}
                        className="w-full p-3 text-right hover:bg-gray-50 transition-colors flex items-center justify-between"
                      >
                        <span className="text-sm font-medium text-gray-800 flex-1">
                          {unit.title}
                        </span>
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                          <div className="w-6 h-6 border-2 border-gray-300 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                          </div>
                          <ChevronDownIcon 
                            className={`w-4 h-4 text-gray-400 transition-transform ${
                              unit.expanded ? 'rotate-180' : ''
                            }`} 
                          />
                        </div>
                      </button>
                      
                      {unit.expanded && (
                        <div className="border-t">
                          {unit.lessons.map((lesson) => (
                            <button 
                              key={lesson.id} 
                              onClick={() => selectLesson(lesson)}
                              className={`w-full p-3 pl-12 rtl:pr-12 rtl:pl-3 hover:bg-gray-50 border-b last:border-b-0 text-left rtl:text-right transition-colors ${
                                currentLesson?.id === lesson.id ? 'bg-blue-50 border-blue-200' : ''
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 flex-1">
                                  {lesson.type === 'test' ? (
                                    <div className="w-4 h-4 bg-orange-500 rounded text-white flex items-center justify-center text-xs">
                                      T
                                    </div>
                                  ) : (
                                    <PlayIcon className="w-4 h-4 text-blue-500" />
                                  )}
                                  <span className="text-sm text-gray-700 flex-1">
                                    {lesson.title}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                  <span className="text-xs text-gray-500">{lesson.duration}</span>
                                  <div className="w-4 h-4 border border-gray-300 rounded-full flex items-center justify-center">
                                    {lesson.completed && (
                                      <CheckCircleIcon className="w-4 h-4 text-green-500" />
                                    )}
                                  </div>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}