import { NextResponse } from 'next/server';
import { calculatePackageCosting } from '@travetic/shared';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.components || !Array.isArray(body.components)) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'INVALID_INPUT',
            message: 'Cost components array is required',
          },
        },
        { status: 400 }
      );
    }

    const result = calculatePackageCosting({
      components: body.components,
      markupType: body.markupType || 'percentage',
      markupValue: body.markupValue || 15,
      discountAmount: body.discountAmount || 0,
      taxPercentage: body.taxPercentage !== undefined ? body.taxPercentage : 5,
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'CALCULATION_ERROR',
          message: error.message || 'Error executing decimal calculation',
        },
      },
      { status: 500 }
    );
  }
}
