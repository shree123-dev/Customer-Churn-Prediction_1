/**
 * Frontend-only Churn Prediction Simulator
 * Calculates a simulated churn probability (0 - 98%) using weighted heuristics
 * based on telecom/SaaS customer attributes. No real ML model or backend is connected.
 */

export function simulateChurnPrediction(input) {
  let score = 22; // baseline probability %
  const riskFactors = [];
  const protectiveFactors = [];

  const tenure = Number(input.tenure) || 0;
  const monthlyCharges = Number(input.monthlyCharges) || 0;
  const totalCharges = Number(input.totalCharges) || 0;

  // Contract Type (strongest driver)
  if (input.contractType === 'Month-to-Month') {
    score += 26;
    riskFactors.push('Month-to-month contract has no long-term lock-in');
  } else if (input.contractType === 'One Year') {
    score -= 8;
    protectiveFactors.push('One-year contract provides moderate commitment');
  } else if (input.contractType === 'Two Year') {
    score -= 18;
    protectiveFactors.push('Two-year contract strongly reduces churn risk');
  }

  // Tenure
  if (tenure <= 6) {
    score += 18;
    riskFactors.push('Early-stage customer (tenure ≤ 6 months)');
  } else if (tenure <= 18) {
    score += 8;
    riskFactors.push('Moderate tenure (7–18 months)');
  } else if (tenure >= 36) {
    score -= 14;
    protectiveFactors.push('Long-term loyal tenure (36+ months)');
  } else {
    score -= 5;
  }

  // Internet Service
  if (input.internetService === 'Fiber Optic') {
    score += 12;
    riskFactors.push('Fiber Optic tier shows higher price sensitivity & churn');
  } else if (input.internetService === 'No') {
    score -= 8;
  }

  // Online Security & Tech Support
  if (input.internetService !== 'No') {
    if (input.onlineSecurity === 'No') {
      score += 7;
      riskFactors.push('No Online Security add-on');
    } else if (input.onlineSecurity === 'Yes') {
      score -= 6;
      protectiveFactors.push('Online Security add-on increases stickiness');
    }

    if (input.techSupport === 'No') {
      score += 7;
      riskFactors.push('No Tech Support coverage');
    } else if (input.techSupport === 'Yes') {
      score -= 6;
      protectiveFactors.push('Tech Support subscription improves satisfaction');
    }
  }

  // Payment Method
  if (input.paymentMethod === 'Electronic Check') {
    score += 11;
    riskFactors.push('Electronic check payment correlates with higher churn');
  } else if (
    input.paymentMethod === 'Bank Transfer (Automatic)' ||
    input.paymentMethod === 'Credit Card (Automatic)'
  ) {
    score -= 6;
    protectiveFactors.push('Automatic payment reduces billing friction');
  }

  // Monthly Charges
  if (monthlyCharges >= 85) {
    score += 11;
    riskFactors.push(`High monthly charges ($${monthlyCharges.toFixed(2)}/mo)`);
  } else if (monthlyCharges <= 35) {
    score -= 6;
    protectiveFactors.push('Low monthly spend reduces price-driven churn');
  }

  // Demographics & Household
  if (input.seniorCitizen === 'Yes') {
    score += 5;
    riskFactors.push('Senior citizen segment shows slightly elevated churn');
  }
  if (input.partner === 'Yes') {
    score -= 4;
    protectiveFactors.push('Partner household increases account stability');
  }
  if (input.dependents === 'Yes') {
    score -= 5;
    protectiveFactors.push('Dependents on plan anchor account retention');
  }

  // Phone Service
  if (input.phoneService === 'No') {
    score += 3;
  }

  // Total Charges consistency
  if (totalCharges > 3000 && tenure > 24) {
    score -= 4;
  }

  const probability = Math.max(4, Math.min(96, Math.round(score)));

  let riskLevel = 'Low';
  if (probability >= 65) {
    riskLevel = 'High';
  } else if (probability >= 35) {
    riskLevel = 'Medium';
  }

  const recommendations = generateRecommendations(input, riskLevel, probability);

  return {
    probability,
    riskLevel,
    riskFactors: riskFactors.slice(0, 4),
    protectiveFactors: protectiveFactors.slice(0, 3),
    recommendations,
    simulatedAt: new Date().toISOString(),
  };
}

export function generateRecommendations(input, riskLevel) {
  const recs = [];

  if (input.contractType === 'Month-to-Month') {
    recs.push({
      title: 'Offer Annual Contract Upgrade',
      description: 'Provide a 15% loyalty discount or 1 free month to transition from Month-to-Month to a 1-Year contract.',
      impact: 'High Impact',
    });
  }

  if (input.internetService !== 'No' && (input.onlineSecurity === 'No' || input.techSupport === 'No')) {
    recs.push({
      title: 'Bundle Security & Tech Support',
      description: 'Include a complimentary 3-month trial of Online Security and Priority Tech Support to increase product stickiness.',
      impact: 'Medium Impact',
    });
  }

  if (input.paymentMethod === 'Electronic Check') {
    recs.push({
      title: 'Incentivize Auto-Pay Enrollment',
      description: 'Offer a $5/month autopay credit for switching from Electronic Check to Credit Card or Bank Transfer.',
      impact: 'Medium Impact',
    });
  }

  if (Number(input.monthlyCharges) >= 80) {
    recs.push({
      title: 'Proactive Plan Right-Sizing',
      description: 'Schedule an account review to optimize plan tier or apply a targeted retention credit before next billing cycle.',
      impact: 'High Impact',
    });
  }

  if (Number(input.tenure) <= 12) {
    recs.push({
      title: '90-Day Onboarding Check-In',
      description: 'Assign a customer success touchpoint to ensure feature adoption and resolve early service friction.',
      impact: 'Medium Impact',
    });
  }

  if (recs.length === 0 || riskLevel === 'Low') {
    recs.push({
      title: 'Enroll in VIP Loyalty Program',
      description: 'Customer shows strong retention signals. Offer referral rewards or early access to new features.',
      impact: 'Low Effort',
    });
  }

  return recs.slice(0, 4);
}
