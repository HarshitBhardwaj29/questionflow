import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import getOrCreateDB from './models/server/dbSetup'
import getOrCreateStorage from './models/server/storage.collections'

export async function middleware(request: NextRequest) {
  
  await Promise.all([
    getOrCreateDB(),
    getOrCreateStorage()
  ])
  return NextResponse.next()
  //.next() to continue the request to the next 
}

export const config = {
  //middleware will run on all routes except in the matcher  
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}