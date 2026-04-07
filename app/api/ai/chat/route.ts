import { NextRequest, NextResponse } from 'next/server';

interface AIResponse {
  pickup: string;
  drop: string;
  fare: number;
}

// Enhanced NLP parser with Q&A + ride booking
const qaData = {
  "what types of cars are available": "We offer Mini, Sedan, SUV, and Premium cars. You can choose based on your budget and comfort.",
  "how much time will the cab take to arrive": "The cab will arrive in approximately 5–10 minutes depending on your location.",
  "is any cab available near me": "Yes, cabs are available near your location. You can book instantly.",
  "what will be the fare from delhi to noida": "The estimated fare is between ₹200–₹350 depending on traffic and demand.",
  "how is the price calculated": "The fare is calculated based on distance, time, traffic conditions, and demand.",
  "is there any surge pricing now": "Surge pricing may apply during peak hours or high demand. You will see the final price before booking.",
  "help me book a cab": "Sure! Please tell me your pickup and drop location. For example: \"Book cab from Office to Home\".",
  "book cab from office to home": "Got it! Booking a cab from Office to Home. Estimated fare will be shown shortly.",
  "is the ride safe": "Yes, all rides are safe. Drivers are verified and you can track your trip in real-time.",
  "do drivers have ratings": "Yes, all drivers are rated by users. You can see ratings before confirming your ride.",
  "which cab is cheapest": "Mini or Economy rides are usually the cheapest option available.",
  "can i book a cab instantly": "Yes, you can book a cab instantly if drivers are available nearby.",
  "can i change pickup location": "Yes, you can update your pickup location before confirming the booking.",
  "can i track my cab": "Yes, you can track your cab in real-time after booking.",
  "what payment methods are available": "You can pay via cash, UPI, cards, or digital wallets."
};

function findQAResponse(lowerMessage: string): string | null {
  const words = lowerMessage.replace(/[?!]/g, '').split(/\s+/);
  for (const [question, answer] of Object.entries(qaData)) {
    if (words.some(word => question.includes(word))) {
      return answer;
    }
  }
  return null;
}

function parseRideRequest(message: string): AIResponse | null {
  const lower = message.toLowerCase();
  
  // Known patterns
  if (lower.includes('delhi') && lower.includes('noida')) {
    return { pickup: 'Delhi', drop: 'Noida', fare: 350 };
  }
  if (lower.includes('airport') && lower.includes('hotel')) {
    return { pickup: 'Airport', drop: 'Hotel', fare: 650 };
  }
  if (lower.includes('office') && lower.includes('home')) {
    return { pickup: 'Office', drop: 'Home', fare: 250 };
  }
  
  // General extraction
  const pickupMatch = lower.match(/(?:from|pickup|start)([^t\\d]+?)(?:to|drop)/i);
  const dropMatch = lower.match(/(?:to|drop|destination)([^\\n$]+)/i);
  
  if (pickupMatch && dropMatch) {
    return {
      pickup: pickupMatch[1].trim(),
      drop: dropMatch[1].trim(),
      fare: Math.floor(Math.random() * 300) + 200
    };
  }
  
  return null;
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();
    
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message required' }, { status: 400 });
    }
    
    const lowerMessage = message.toLowerCase();
    
    // Check Q&A first
    const qaResponse = findQAResponse(lowerMessage);
    if (qaResponse) {
      return NextResponse.json({ 
        pickup: '', 
        drop: '', 
        fare: 0,
        message: qaResponse
      });
    }
    
    // Then ride booking
    const rideData = parseRideRequest(message);
    
    if (!rideData) {
      return NextResponse.json({ 
        pickup: '', 
        drop: '', 
        fare: 0,
        message: 'I can help with car types, fares, safety, payments, or booking rides! Try suggestions or "What types of cars?"'
      });
    }
    
    return NextResponse.json({
      pickup: rideData.pickup,
      drop: rideData.drop,
      fare: rideData.fare,
      message: `Perfect! Pickup: ${rideData.pickup} → Drop: ${rideData.drop}\\nEstimated Fare: ₹${rideData.fare}\\n✓ Form auto-filled!`
    });
    
  } catch (error) {
    console.error('AI Chat error:', error);
    return NextResponse.json({ error: 'Server error, try again' }, { status: 500 });
  }
}

