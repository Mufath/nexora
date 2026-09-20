import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';

export async function getSession(request?: Request) {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get('nexora-session')?.value;
    if (session) return session;
  } catch {
    // cookies() might fail outside Next request lifecycle
  }

  if (request) {
    const customUserId = request.headers.get('x-user-id');
    if (customUserId) return customUserId;

    const cookieHeader = request.headers.get('cookie');
    if (cookieHeader) {
      const match = cookieHeader.match(/nexora-session=([^;]+)/);
      if (match) return match[1];
    }
  }

  // Fallback to first active owner user in DB for seamless demo experience
  const defaultUser = await prisma.user.findFirst();
  return defaultUser?.id || null;
}

export async function getBusinessId(request?: Request) {
  const userId = await getSession(request);
  if (!userId) {
    const defaultBusiness = await prisma.business.findFirst();
    return defaultBusiness?.id || null;
  }
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { businessId: true }
  });
  if (user?.businessId) return user.businessId;

  const defaultBusiness = await prisma.business.findFirst();
  return defaultBusiness?.id || null;
}

export async function getUser(request?: Request) {
  const userId = await getSession(request);
  if (!userId) return null;
  return prisma.user.findUnique({
    where: { id: userId },
  });
}
