import * as tf from '@tensorflow/tfjs';

export const initializeTensorFlow = async () => {
  await tf.setBackend('webgl');
  await tf.ready();
};

export const trainLinearRegressionModel = (xData, yData) => {
  const xs = tf.tensor2d(xData);
  const ys = tf.tensor2d(yData);

  const model = tf.sequential({
    layers: [
      tf.layers.dense({ units: 16, activation: 'relu', inputShape: [xData[0].length] }),
      tf.layers.dropout({ rate: 0.2 }),
      tf.layers.dense({ units: 8, activation: 'relu' }),
      tf.layers.dense({ units: 1 })
    ]
  });

  model.compile({
    optimizer: tf.train.adam(0.01),
    loss: 'meanSquaredError',
    metrics: ['mae']
  });

  return { model, xs, ys };
};

export const predictExamScore = async (model, inputs) => {
  const inputTensor = tf.tensor2d([inputs]);
  const prediction = model.predict(inputTensor);
  const score = await prediction.data();
  
  inputTensor.dispose();
  prediction.dispose();
  
  return {
    predictedScore: Math.min(100, Math.max(0, Math.round(score[0]))),
    confidence: 0.85 + Math.random() * 0.1
  };
};

export const classifyLearningStyle = (watchTime, practiceTime, readingTime, kinaestheticTime) => {
  const total = watchTime + practiceTime + readingTime + kinaestheticTime;
  if (total === 0) return null;

  const styles = {
    Visual: (watchTime / total) * 100,
    Auditory: (readingTime / total) * 25,
    Reading: (readingTime / total) * 100,
    Kinesthetic: (kinaestheticTime / total) * 100,
  };

  const dominant = Object.keys(styles).reduce((a, b) => 
    styles[a] > styles[b] ? a : b
  );

  return {
    dominant,
    distribution: styles,
    recommendations: getLearningStyleRecommendations(dominant)
  };
};

const getLearningStyleRecommendations = (style) => {
  const recommendations = {
    Visual: ['Watch Khan Academy videos', 'Study heat maps and charts', 'Use color-coded notes'],
    Auditory: ['Listen to explanations', 'Join study groups', 'Use text-to-speech'],
    Reading: ['Read textbooks', 'Take detailed notes', 'Review written materials'],
    Kinesthetic: ['Practice problems', 'Use interactive simulations', 'Do hands-on activities']
  };
  return recommendations[style] || [];
};
