import { NextResponse } from 'next/server';
import { getClaimById, setClaimTag } from '@/database/queries.js';
import { classifyClaim } from '@/ml/classify-claim.js';

export async function POST(_request, { params }) {
  try {
    const resolvedParams = await params;
    const claimId = parseInt(resolvedParams.id);

    if (isNaN(claimId)) {
      return NextResponse.json({ error: 'Invalid claim ID' }, { status: 400 });
    }

    const claim = await getClaimById(claimId);

    if (!claim) {
      return NextResponse.json({ error: 'Claim not found' }, { status: 404 });
    }

    const tag = await classifyClaim(claim.content);

    if (!tag) {
      return NextResponse.json({ error: 'The model did not return a valid tag' }, { status: 422 });
    }

    await setClaimTag(claimId, tag);

    return NextResponse.json({ tag });
  } catch (error) {
    console.error('Error auto-tagging claim:', error);
    return NextResponse.json({ error: 'Failed to auto-tag claim' }, { status: 500 });
  }
}
