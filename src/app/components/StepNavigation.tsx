"use client";

import {
  Box,
  Progress,
  Tabs,
  TabList,
  Tab,
  VStack,
} from "@chakra-ui/react";

interface Step {
  label: string;
  isCompleted: boolean;
}

interface StepNavigationProps {
  currentStep: number;
  steps: Step[];
  onStepChange: (stepIndex: number) => void;
}

export default function StepNavigation({
  currentStep,
  steps,
  onStepChange,
}: StepNavigationProps) {
  const progressPercent = (currentStep / (steps.length - 1)) * 100;

  return (
    <VStack mb={6} spacing={4} w="100%">
      <Progress value={progressPercent} size="sm" colorScheme="blue" w="100%" borderRadius="md" />

      <Tabs
        index={currentStep}
        onChange={(index) => {
          if (index <= currentStep) {
            onStepChange(index);
          }
        }}
        variant="unstyled"
        isFitted
        w="100%"
      >
        <TabList gap={2}>
          {steps.map((step, index) => (
            <Tab
              key={index}
              isDisabled={index > currentStep}
              _selected={{
                bgGradient: "linear(to-tr, teal.400, teal.600)",
                color: "white",
                borderRadius: "md",
              }}
              fontSize="sm"
              borderRadius="md"
              fontWeight="semibold"
            >
              {step.label}
            </Tab>
          ))}
        </TabList>
      </Tabs>
    </VStack>
  );
}
