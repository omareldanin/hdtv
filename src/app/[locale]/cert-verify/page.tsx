'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

type Props = {
  params: { locale: string };
};

export default function CertVerifyPage({ params: { locale } }: Props) {
  const t = useTranslations('certVerify');
  const [certificateId, setCertificateId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    isValid: boolean;
    certificate?: {
      id: string;
      studentName: string;
      courseName: string;
      instructorName: string;
      issueDate: string;
      completionDate: string;
    };
    message: string;
  } | null>(null);

  const handleVerify = async () => {
    if (!certificateId.trim()) return;
    
    setIsVerifying(true);
    setVerificationResult(null);
    
    // Simulate API call
    setTimeout(() => {
      // Mock verification result - in real app this would be an API call
      if (certificateId === '19322') {
        setVerificationResult({
          isValid: true,
          certificate: {
            id: '19322',
            studentName: 'احمد محمد علي',
            courseName: 'دورة التسويق الرقمي المتقدم',
            instructorName: 'د. سارة أحمد',
            issueDate: '2024-01-15',
            completionDate: '2024-01-10'
          },
          message: t('validCertificate')
        });
      } else {
        setVerificationResult({
          isValid: false,
          message: t('invalidCertificate')
        });
      }
      setIsVerifying(false);
    }, 2000);
  };

  const resetForm = () => {
    setCertificateId('');
    setVerificationResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 rtl:text-right ltr:text-left">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href={`/${locale}/dashboard`}
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4"
          >
            <i className="fas fa-arrow-left me-2 rtl:fa-arrow-right"></i>
            {t('backToDashboard')}
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t('title')}
          </h1>
          <p className="text-gray-600">
            {t('description')}
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Verification Form */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {t('verificationForm')}
              </h2>
              <i className="fas fa-shield-alt text-green-600 text-2xl"></i>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="certificateId" className="block text-sm font-medium text-gray-700 mb-2">
                  {t('certificateIdLabel')}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="certificateId"
                    value={certificateId}
                    onChange={(e) => setCertificateId(e.target.value)}
                    placeholder={t('certificateIdPlaceholder')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={isVerifying}
                  />
                  <div className="absolute inset-y-0 end-0 flex items-center pe-3">
                    <i className="fas fa-barcode text-gray-400"></i>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleVerify}
                  disabled={!certificateId.trim() || isVerifying}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  {isVerifying ? (
                    <>
                      <i className="fas fa-spinner fa-spin me-2"></i>
                      {t('verifying')}
                    </>
                  ) : (
                    <>
                      <i className="fas fa-search me-2"></i>
                      {t('verify')}
                    </>
                  )}
                </button>
                
                {verificationResult && (
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <i className="fas fa-redo me-2"></i>
                    {t('reset')}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Results */}
          {verificationResult && (
            <div className={`rounded-lg shadow-md p-6 ${
              verificationResult.isValid 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}>
              <div className="flex items-center mb-4">
                <i className={`fas ${
                  verificationResult.isValid ? 'fa-check-circle text-green-600' : 'fa-times-circle text-red-600'
                } text-2xl me-3`}></i>
                <h3 className={`text-xl font-semibold ${
                  verificationResult.isValid ? 'text-green-900' : 'text-red-900'
                }`}>
                  {verificationResult.isValid ? t('certificateValid') : t('certificateInvalid')}
                </h3>
              </div>

              <p className={`mb-4 ${
                verificationResult.isValid ? 'text-green-800' : 'text-red-800'
              }`}>
                {verificationResult.message}
              </p>

              {verificationResult.isValid && verificationResult.certificate && (
                <div className="bg-white rounded-lg p-4 border border-green-300">
                  <h4 className="font-semibold text-gray-900 mb-3">{t('certificateDetails')}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-600">{t('studentName')}:</span>
                      <p className="text-gray-900">{verificationResult.certificate.studentName}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">{t('courseName')}:</span>
                      <p className="text-gray-900">{verificationResult.certificate.courseName}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">{t('instructor')}:</span>
                      <p className="text-gray-900">{verificationResult.certificate.instructorName}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">{t('issueDate')}:</span>
                      <p className="text-gray-900">{verificationResult.certificate.issueDate}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Help Section */}
          <div className="bg-blue-50 rounded-lg p-6 mt-6">
            <div className="flex items-start">
              <i className="fas fa-info-circle text-blue-600 text-xl me-3 mt-1"></i>
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">{t('howToFind')}</h3>
                <ul className="text-blue-800 text-sm space-y-1">
                  <li>• {t('helpPoint1')}</li>
                  <li>• {t('helpPoint2')}</li>
                  <li>• {t('helpPoint3')}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}