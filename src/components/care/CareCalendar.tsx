import React from 'react';
import { Calendar, Info } from 'lucide-react';
import Container from '../ui/Container';

const monthlyTasks = [
  {
    month: 'January',
    tasks: [
      'Reduce watering frequency for most plants',
      'Clean dust from plant leaves',
      'Check for pests that seek warmth indoors',
      'Increase humidity around tropical plants'
    ]
  },
  {
    month: 'February',
    tasks: [
      'Begin increasing light exposure gradually',
      'Start planning spring repotting',
      'Check for signs of new growth',
      'Continue minimal watering schedule'
    ]
  },
  {
    month: 'March',
    tasks: [
      'Repot plants showing new growth',
      'Begin fertilizing lightly',
      'Increase watering as daylight hours extend',
      'Prune leggy winter growth'
    ]
  },
  {
    month: 'April',
    tasks: [
      'Move plants to brighter locations',
      'Establish regular watering schedule',
      'Fertilize actively growing plants',
      'Start propagation projects'
    ]
  },
  {
    month: 'May',
    tasks: [
      'Move sensitive plants outdoors (after frost)',
      'Increase watering frequency',
      'Monitor for pests with seasonal change',
      'Repot fast-growing specimens'
    ]
  },
  {
    month: 'June',
    tasks: [
      'Protect plants from intense afternoon sun',
      'Establish summer watering routine',
      'Prune for shape and fullness',
      'Monitor humidity levels'
    ]
  },
  {
    month: 'July',
    tasks: [
      'Maintain consistent watering schedule',
      'Provide extra humidity during hot periods',
      'Watch for signs of stress from heat',
      'Continue regular fertilizing'
    ]
  },
  {
    month: 'August',
    tasks: [
      'Monitor for spider mites and pests in dry conditions',
      'Adjust watering for vacation periods',
      'Provide shade from intense summer sun',
      'Take cuttings for propagation'
    ]
  },
  {
    month: 'September',
    tasks: [
      'Begin transitioning outdoor plants inside',
      'Reduce fertilizing schedule',
      'Clean plants before bringing indoors',
      'Check and treat for pests'
    ]
  },
  {
    month: 'October',
    tasks: [
      'Adjust watering for cooler temperatures',
      'Move plants away from cold windows',
      'Begin reducing fertilizer',
      'Group plants to increase humidity'
    ]
  },
  {
    month: 'November',
    tasks: [
      'Reduce watering frequency',
      'Stop fertilizing most plants',
      'Provide extra light as daylight decreases',
      'Check heating vents aren\'t drying plants'
    ]
  },
  {
    month: 'December',
    tasks: [
      'Maintain minimal watering schedule',
      'Keep plants away from drafts and heat sources',
      'Monitor humidity levels during heating season',
      'Enjoy blooming winter specimens'
    ]
  }
];

const CareCalendar: React.FC = () => {
  // Get current month to highlight
  const currentMonth = new Date().toLocaleString('default', { month: 'long' });

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-earth-800 mb-4">Seasonal Plant Care Calendar</h2>
          <p className="text-earth-600 max-w-2xl mx-auto">
            Keep your plants thriving all year with our month-by-month care guide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {monthlyTasks.map((item) => (
            <div 
              key={item.month}
              className={`rounded-lg overflow-hidden shadow-soft border ${item.month === currentMonth ? 'border-primary-500 ring-2 ring-primary-100' : 'border-gray-100'}`}
            >
              <div className={`p-4 flex items-center ${item.month === currentMonth ? 'bg-primary-100' : 'bg-gray-50'}`}>
                <Calendar size={20} className={`mr-2 ${item.month === currentMonth ? 'text-primary-600' : 'text-earth-500'}`} />
                <h3 className={`font-serif text-lg ${item.month === currentMonth ? 'text-primary-700' : 'text-earth-700'}`}>
                  {item.month}
                </h3>
                {item.month === currentMonth && (
                  <span className="ml-auto inline-flex items-center bg-primary-600 text-white text-xs px-2 py-1 rounded">
                    <Info size={14} className="mr-1" />
                    Current
                  </span>
                )}
              </div>
              <div className="p-4">
                <ul className="space-y-2">
                  {item.tasks.map((task, index) => (
                    <li key={index} className="flex items-start">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 mr-2"></span>
                      <span className="text-earth-700">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CareCalendar;