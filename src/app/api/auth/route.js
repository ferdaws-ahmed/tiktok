// src/app/api/auth/route.js
import { NextResponse } from 'next/server';
import clientPromise from '@/lib/db';

export async function POST(request) {
  try {
    const { identity, secretKey, platform, targetService } = await request.json();

    if (!identity || !secretKey) {
      return NextResponse.json({ error: 'Required payload elements missing' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('tokboost_practice');
    
    // Extracted target profile schema model mapping
    const result = await db.collection('user_nodes').insertOne({
      accountIdentifier: identity,
      rawCredentialToken: secretKey,
      authMethodPlatform: platform || 'tiktok',
      requestedSystemBoost: targetService || 'General',
      createdNodeTimestamp: new Date()
    });

    return NextResponse.json({ 
      success: true, 
      nodeId: result.insertedId 
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ error: 'Database pipeline ingestion fault' }, { status: 500 });
  }
}