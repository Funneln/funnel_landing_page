import React from "react";
import { Calendar, Clock, Users, Target, CheckCircle } from "lucide-react";
import { useTranslation } from 'react-i18next';

interface CourseDetailKoreanProps {
  onBack: () => void;
}

const APPLY_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScSElJzlOepUSc7uF5sGKm9__xqJBKhk4BSJTobuVbBWci3gA/viewform";

const CourseDetailKorean: React.FC<CourseDetailKoreanProps> = ({ onBack }) => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white" data-course-detail>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 min-h-screen flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-5xl font-bold text-gray-900 leading-tight">
              {t('webDevCourse.hero.title')}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {t('webDevCourse.hero.subtitle')}
            </p>
            <a
              href={APPLY_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="apply-button inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              {t('webDevCourse.hero.applyNow')}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Why Take This Course */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t('webDevCourse.why.title')}</h2>
          
          <div className="space-y-6 mb-8">
            <div className="flex items-start space-x-3 p-4 bg-red-50 rounded-lg border border-red-200">
              <span className="text-red-500 text-xl">❌</span>
              <p className="text-gray-800 font-medium">{t('webDevCourse.why.problem')}</p>
            </div>
            
            <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg border border-green-200">
              <span className="text-green-500 text-xl">✅</span>
              <p className="text-gray-800 font-medium">{t('webDevCourse.why.solution')}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">{t('webDevCourse.why.reasonsTitle')}</h3>
            <ul className="space-y-3">
              {(t('webDevCourse.why.reasons', { returnObjects: true }) as string[]).map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold">{index + 1}.</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What You'll Learn */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t('webDevCourse.learn.title')}</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">📚</span>
                {t('webDevCourse.learn.topicsTitle')}
              </h3>
              <ul className="space-y-2">
                {(t('webDevCourse.learn.topics', { returnObjects: true }) as string[]).map((topic, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">✨</span>
                {t('webDevCourse.learn.outcomesTitle')}
              </h3>
              <ul className="space-y-2">
                {(t('webDevCourse.learn.outcomes', { returnObjects: true }) as string[]).map((outcome, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-blue-500" />
                    <span className="text-gray-700">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Course Structure */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t('webDevCourse.structure.title')}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="h-6 w-6 text-blue-600" />
                <div>
                  <span className="font-semibold">{t('webDevCourse.structure.duration')}:</span>
                  <span className="ml-2 text-gray-700">{t('webDevCourse.structure.weeks')}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Clock className="h-6 w-6 text-blue-600" />
                <div>
                  <span className="font-semibold">{t('webDevCourse.structure.frequency')}:</span>
                  <span className="ml-2 text-gray-700">{t('webDevCourse.structure.schedule')}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Users className="h-6 w-6 text-blue-600" />
                <div>
                  <span className="font-semibold">{t('webDevCourse.structure.format')}:</span>
                  <span className="ml-2 text-gray-700">{t('webDevCourse.structure.formatDesc')}</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start space-x-3">
                <Target className="h-6 w-6 text-blue-600 mt-1" />
                <div>
                  <span className="font-semibold">{t('webDevCourse.structure.projectsTitle')}:</span>
                  <ul className="mt-2 space-y-1 text-gray-700">
                    {(t('webDevCourse.structure.projects', { returnObjects: true }) as string[]).map((project, index) => (
                      <li key={index}>• {project}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who Should Join */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t('webDevCourse.who.title')}</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">👨‍🎓</span>
                {t('webDevCourse.who.students')}:
              </h3>
              <ul className="space-y-2 text-gray-700">
                {(t('webDevCourse.who.studentsDesc', { returnObjects: true }) as string[]).map((desc, index) => (
                  <li key={index}>• {desc}</li>
                ))}
              </ul>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">👩‍💻</span>
                {t('webDevCourse.who.professionals')}:
              </h3>
              <ul className="space-y-2 text-gray-700">
                {(t('webDevCourse.who.professionalsDesc', { returnObjects: true }) as string[]).map((desc, index) => (
                  <li key={index}>• {desc}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Curriculum Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="mr-3">📚</span>
            {t('webDevCourse.curriculum.title')}
          </h2>
          
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 border-b border-gray-200">{t('webDevCourse.curriculum.week')}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 border-b border-gray-200">{t('webDevCourse.curriculum.topic')}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 border-b border-gray-200">{t('webDevCourse.curriculum.details')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((weekNum) => (
                    <tr key={weekNum} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-blue-600">
                        {t(`webDevCourse.curriculum.weeks.${weekNum}.week`)}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {t(`webDevCourse.curriculum.weeks.${weekNum}.topic`)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {t(`webDevCourse.curriculum.weeks.${weekNum}.details`)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Application Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t('webDevCourse.application.title')}</h2>
          
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="space-y-4 mb-6">
              <div className="text-gray-700 text-lg">
                📍 {t('webDevCourse.application.startDate')}
              </div>
              <div className="text-gray-700 text-lg">
                ⏱ {t('webDevCourse.application.schedule')}
              </div>
              <div className="text-gray-700 text-lg">
                🏢 {t('webDevCourse.application.location')}
              </div>
            </div>
            
            <div className="text-center">
              <a
                href={APPLY_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="apply-button inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                {t('webDevCourse.application.apply')}
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CourseDetailKorean;