import { headers } from 'next/headers';

const IP_HEADER_PRIORITIES = [
    'cf-connecting-ip',
    'x-client-ip',
    'x-forwarded-for',
    'fastly-client-ip',
    'true-client-ip',
    'x-real-ip',
    'x-cluster-client-ip',
    'x-forwarded',
    'forwarded-for',
    'forwarded',
]

export const getIpAddress = async () => {
    const headersList = await headers();
    for (const header of IP_HEADER_PRIORITIES) {
        const value = headersList.get(header);
        if (typeof value === 'string') {
            const ip = value.split(',')[0].trim();
            if (ip) return ip;
        }
    }
    return '0.0.0.0';

}
