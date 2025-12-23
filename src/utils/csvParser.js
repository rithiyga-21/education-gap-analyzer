export const parseCSVScores = (csvContent) => {
  const lines = csvContent.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  const assessments = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    if (values.length === headers.length && values[0]) {
      const topics = {};
      let subject = '';

      headers.forEach((header, index) => {
        if (header.toLowerCase() === 'subject') {
          subject = values[index];
        } else if (header.toLowerCase() !== 'date' && header.toLowerCase() !== 'name') {
          topics[header] = parseFloat(values[index]) || 0;
        }
      });

      if (subject && Object.keys(topics).length > 0) {
        assessments.push({
          subject,
          topics,
          date: new Date().toISOString()
        });
      }
    }
  }

  return assessments;
};

export const generateCSVTemplate = () => {
  const template = `Subject,Chapter 1,Chapter 2,Chapter 3,Chapter 4,Chapter 5,Date
Mathematics,85,75,90,60,80,${new Date().toISOString().split('T')[0]}
English,70,80,75,85,70,${new Date().toISOString().split('T')[0]}
Science,88,92,85,78,95,${new Date().toISOString().split('T')[0]}`;
  
  return template;
};

export const downloadCSVTemplate = () => {
  const element = document.createElement('a');
  const file = new Blob([generateCSVTemplate()], { type: 'text/csv' });
  element.href = URL.createObjectURL(file);
  element.download = 'score-template.csv';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
