export default function LegacyLoginRoute() {
  return null;
}

export async function getServerSideProps() {
  return {
    redirect: {
      destination: '/user/auth',
      permanent: true,
    },
  };
}
