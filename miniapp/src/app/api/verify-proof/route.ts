import {
  ISuccessResult,
  IVerifyResponse,
  verifyCloudProof,
} from '@worldcoin/minikit-js';
import { NextRequest, NextResponse } from 'next/server';

interface IRequestPayload {
  payload: ISuccessResult;
  action: string;
  signal: string | undefined;
}

/**
 * This route is used to verify the proof of the user
 * It is critical proofs are verified from the server side
 * Read More: https://docs.world.org/mini-apps/commands/verify#verifying-the-proof
 */
export async function POST(req: NextRequest) {
  try {
    const { payload, action, signal } = (await req.json()) as IRequestPayload;
    const app_id = process.env.NEXT_PUBLIC_APP_ID as `app_${string}`;
    const configuredAction = (process.env.NEXT_PUBLIC_ACTION as string) || action;

    const verifyRes = (await verifyCloudProof(
      payload,
      app_id,
      configuredAction,
      signal,
    )) as IVerifyResponse;

    if (verifyRes.success) {
      return NextResponse.json({ verifyRes, status: 200 });
    }

    console.error('verify-proof failed', { app_id, action: configuredAction, verifyRes });
    return NextResponse.json({ verifyRes, status: 400 });
  } catch (err: any) {
    console.error('verify-proof error', err?.message || err);
    return NextResponse.json({ error: err?.message || 'unknown_error' }, { status: 500 });
  }
}
