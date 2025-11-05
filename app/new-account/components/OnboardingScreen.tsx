"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Step1Name } from './Step1Name';
import { Step2Work } from './Step2Work';
import { Step3Village } from './Step3Village';
import { Step4Photo } from './Step4Photo';
import { RuralBackground } from './RuralBackground';

export function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const goNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Mobile Frame */}
      <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden" style={{ height: '90vh', maxHeight: '800px' }}>
        {/* Rural Background Illustrations */}
        <RuralBackground />

        {/* Content Container */}
        <div className="relative z-10 h-full flex flex-col p-6">
          {/* Header with Logo and Progress */}
          <div className="mb-8">
            <div className="text-center mb-4">
              <h1 className="text-green-700 mb-1">RURALVERSE</h1>
              <p className="text-sm text-gray-600">Voice Registration</p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-gray-600">
                <span>Step {currentStep} of {totalSteps}</span>
                <span>{Math.round(progressPercentage)}%</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
          </div>

          {/* Step Content */}
          <div className="flex-1 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <Step1Name />
                </motion.div>
              )}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <Step2Work />
                </motion.div>
              )}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <Step3Village />
                </motion.div>
              )}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <Step4Photo />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-8">
            <Button
              variant="outline"
              onClick={goBack}
              disabled={currentStep === 1}
              className="flex-1 border-2 border-green-600 text-green-700 hover:bg-green-50 disabled:opacity-30"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back
            </Button>
            <Button
              onClick={goNext}
              disabled={currentStep === totalSteps}
              className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg disabled:opacity-50"
            >
              {currentStep === totalSteps ? 'Finish' : 'Next'}
              <ChevronRight className="w-5 h-5 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
