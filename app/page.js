'use client';

export default function Home() {
  const itinerary = {
    title: "Kolkata to Varanasi (Benaras) Train Journey",
    duration: "December 6-9, 2025",
    days: [
      {
        day: "Day 1 - December 6 (Friday Night)",
        events: [
          {
            time: "20:00",
            title: "Depart from Howrah Junction",
            details: "Board Train: 13009 - Doon Express",
            icon: "🚂",
            type: "train"
          },
          {
            time: "20:30",
            title: "Journey Begins",
            details: "Settle in for overnight journey (approx. 10-11 hours)",
            icon: "🌙",
            type: "travel"
          }
        ]
      },
      {
        day: "Day 2 - December 7 (Saturday Morning)",
        events: [
          {
            time: "07:15",
            title: "Arrive at Varanasi Junction",
            details: "Distance: ~690 km | Duration: ~11 hours",
            icon: "🏁",
            type: "arrival"
          },
          {
            time: "09:00",
            title: "Hotel Check-in",
            details: "Recommended: Hotels near Godowlia or Assi Ghat area",
            icon: "🏨",
            type: "hotel"
          },
          {
            time: "11:00",
            title: "Visit Kashi Vishwanath Temple",
            details: "Most sacred Shiva temple - Dress modestly, no phones allowed inside",
            icon: "🛕",
            type: "sight"
          },
          {
            time: "13:00",
            title: "Lunch at Blue Lassi",
            details: "Famous lassi shop near Kashi Vishwanath Temple",
            icon: "🍽️",
            type: "food"
          },
          {
            time: "15:00",
            title: "Explore Varanasi Ghats",
            details: "Walk along Dashashwamedh Ghat, Manikarnika Ghat, Assi Ghat",
            icon: "🚶",
            type: "sight"
          },
          {
            time: "18:00",
            title: "Ganga Aarti at Dashashwamedh Ghat",
            details: "Spectacular evening ritual - Arrive 30 min early for good spot",
            icon: "🪔",
            type: "event"
          },
          {
            time: "20:00",
            title: "Dinner at Pizzeria Vatika Cafe",
            details: "Popular rooftop restaurant with Ganga views",
            icon: "🍽️",
            type: "food"
          }
        ]
      },
      {
        day: "Day 3 - December 8 (Sunday)",
        events: [
          {
            time: "05:30",
            title: "Sunrise Boat Ride on Ganges",
            details: "Book private boat (₹400-600) - Witness morning rituals & cremations",
            icon: "⛵",
            type: "event"
          },
          {
            time: "08:00",
            title: "Breakfast at Kashi Chat Bhandar",
            details: "Try authentic kachori-sabzi and jalebi",
            icon: "🍽️",
            type: "food"
          },
          {
            time: "10:00",
            title: "Visit Sarnath",
            details: "Buddhist pilgrimage site (10 km away) - Where Buddha gave first sermon",
            icon: "☸️",
            type: "sight"
          },
          {
            time: "13:00",
            title: "Lunch at Keshari Ruchikar Restaurant",
            details: "Local Banarasi thali",
            icon: "🍽️",
            type: "food"
          },
          {
            time: "15:00",
            title: "Banaras Hindu University & Bharat Kala Bhavan Museum",
            details: "Beautiful campus and art museum",
            icon: "🏛️",
            type: "sight"
          },
          {
            time: "17:00",
            title: "Shopping at Vishwanath Gali & Thatheri Bazaar",
            details: "Buy Banarasi silk sarees, brass items, wooden toys",
            icon: "🛍️",
            type: "activity"
          },
          {
            time: "19:00",
            title: "Dinner at Open Hand Cafe",
            details: "Rooftop dining with cultural performances",
            icon: "🍽️",
            type: "food"
          }
        ]
      },
      {
        day: "Day 4 - December 9 (Monday)",
        events: [
          {
            time: "06:00",
            title: "Morning Walk at Assi Ghat",
            details: "Peaceful morning atmosphere, yoga enthusiasts",
            icon: "🧘",
            type: "activity"
          },
          {
            time: "08:00",
            title: "Breakfast & Hotel Checkout",
            details: "Try Baati Chokha or Poha-Jalebi",
            icon: "🏨",
            type: "hotel"
          },
          {
            time: "10:00",
            title: "Visit Durga Temple & Tulsi Manas Temple",
            details: "Famous temples in Varanasi",
            icon: "🛕",
            type: "sight"
          },
          {
            time: "13:00",
            title: "Lunch at Deena Chat Bhandar",
            details: "Try famous Tamatar Chaat and Palak Chaat",
            icon: "🍽️",
            type: "food"
          },
          {
            time: "15:00",
            title: "Relaxation Time",
            details: "Explore local markets or rest before journey",
            icon: "☕",
            type: "activity"
          },
          {
            time: "18:00",
            title: "Dinner & Travel Preparation",
            details: "Light dinner before train journey",
            icon: "🍽️",
            type: "food"
          },
          {
            time: "21:30",
            title: "Depart from Varanasi Junction",
            details: "Board Train: 13010 - Doon Express (Return)",
            icon: "🚂",
            type: "train"
          },
          {
            time: "23:00",
            title: "Night Journey to Kolkata",
            details: "Overnight travel - Arrive Howrah early morning Dec 10",
            icon: "🌙",
            type: "travel"
          }
        ]
      }
    ],
    trainDetails: [
      {
        route: "Outbound Journey",
        train: "13009 - Doon Express",
        from: "Howrah Junction (HWH)",
        to: "Varanasi Junction (BSB)",
        departure: "20:00, Dec 6",
        arrival: "07:15, Dec 7",
        duration: "11h 15m",
        class: "Sleeper (SL) / 3AC / 2AC"
      },
      {
        route: "Return Journey",
        train: "13010 - Doon Express",
        from: "Varanasi Junction (BSB)",
        to: "Howrah Junction (HWH)",
        departure: "21:30, Dec 9",
        arrival: "08:45, Dec 10",
        duration: "11h 15m",
        class: "Sleeper (SL) / 3AC / 2AC"
      }
    ],
    tips: [
      "Book train tickets NOW - December is peak season",
      "Carry valid ID proof for temple entry and train travel",
      "Dress modestly for temple visits (covered shoulders and legs)",
      "Stay hydrated and be cautious with street food initially",
      "Hire a local guide for better understanding of ghats and rituals",
      "Keep small denominations for boat rides and shopping",
      "Be respectful at cremation ghats - no photography",
      "Best accommodation: Near Assi Ghat or Godowlia area",
      "Download offline maps as network can be spotty near ghats"
    ]
  };

  const getIconStyle = (type) => {
    const colors = {
      train: '#2563eb',
      travel: '#7c3aed',
      arrival: '#059669',
      hotel: '#dc2626',
      sight: '#ea580c',
      food: '#ca8a04',
      event: '#db2777',
      activity: '#0891b2'
    };
    return colors[type] || '#6b7280';
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          padding: '40px',
          color: 'white',
          textAlign: 'center'
        }}>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '2.5rem', fontWeight: 'bold' }}>
            🚂 {itinerary.title}
          </h1>
          <p style={{ margin: 0, fontSize: '1.2rem', opacity: 0.9 }}>
            {itinerary.duration}
          </p>
        </div>

        <div style={{ padding: '40px' }}>
          <div style={{
            background: '#fef3c7',
            border: '2px solid #f59e0b',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '30px'
          }}>
            <h3 style={{ margin: '0 0 15px 0', color: '#92400e', fontSize: '1.2rem' }}>
              🎫 Train Booking Details
            </h3>
            {itinerary.trainDetails.map((train, idx) => (
              <div key={idx} style={{
                background: 'white',
                borderRadius: '8px',
                padding: '15px',
                marginBottom: idx === 0 ? '15px' : '0'
              }}>
                <div style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
                  {train.route}
                </div>
                <div style={{ color: '#374151', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  <div><strong>Train:</strong> {train.train}</div>
                  <div><strong>From:</strong> {train.from} → <strong>To:</strong> {train.to}</div>
                  <div><strong>Departure:</strong> {train.departure} | <strong>Arrival:</strong> {train.arrival}</div>
                  <div><strong>Duration:</strong> {train.duration} | <strong>Class:</strong> {train.class}</div>
                </div>
              </div>
            ))}
          </div>

          {itinerary.days.map((day, dayIdx) => (
            <div key={dayIdx} style={{ marginBottom: '40px' }}>
              <h2 style={{
                color: '#1f2937',
                fontSize: '1.8rem',
                marginBottom: '20px',
                paddingBottom: '10px',
                borderBottom: '3px solid #f5576c'
              }}>
                {day.day}
              </h2>

              <div style={{ position: 'relative', paddingLeft: '60px' }}>
                <div style={{
                  position: 'absolute',
                  left: '24px',
                  top: '0',
                  bottom: '0',
                  width: '3px',
                  background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)'
                }} />

                {day.events.map((event, eventIdx) => (
                  <div key={eventIdx} style={{
                    position: 'relative',
                    marginBottom: '30px'
                  }}>
                    <div style={{
                      position: 'absolute',
                      left: '-46px',
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: getIconStyle(event.type),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                    }}>
                      {event.icon}
                    </div>

                    <div style={{
                      background: '#f9fafb',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '2px solid #e5e7eb',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(5px)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px',
                        marginBottom: '10px'
                      }}>
                        <span style={{
                          background: getIconStyle(event.type),
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '20px',
                          fontSize: '0.9rem',
                          fontWeight: 'bold'
                        }}>
                          {event.time}
                        </span>
                        <h3 style={{
                          margin: 0,
                          color: '#1f2937',
                          fontSize: '1.2rem'
                        }}>
                          {event.title}
                        </h3>
                      </div>
                      <p style={{
                        margin: 0,
                        color: '#6b7280',
                        fontSize: '0.95rem',
                        lineHeight: '1.5'
                      }}>
                        {event.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div style={{
            background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
            borderRadius: '12px',
            padding: '30px',
            marginTop: '40px'
          }}>
            <h3 style={{
              margin: '0 0 20px 0',
              color: '#1f2937',
              fontSize: '1.5rem'
            }}>
              💡 Essential Travel Tips
            </h3>
            <ul style={{
              margin: 0,
              paddingLeft: '20px',
              color: '#374151',
              lineHeight: '2'
            }}>
              {itinerary.tips.map((tip, idx) => (
                <li key={idx} style={{ marginBottom: '8px' }}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{
          background: '#f3f4f6',
          padding: '20px',
          textAlign: 'center',
          color: '#6b7280',
          fontSize: '0.9rem'
        }}>
          Have a wonderful journey! 🙏 गंगा मैया की जय! 🕉️
        </div>
      </div>
    </div>
  );
}
