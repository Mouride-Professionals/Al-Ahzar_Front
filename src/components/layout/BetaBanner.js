import { Box, Container, HStack, Link as ChakraLink, Text } from '@chakra-ui/react';
import { colors } from '@theme';
import { useTranslations } from 'next-intl';
import { HiOutlineSparkles } from 'react-icons/hi';

const NEW_APP_URL = process.env.NEXT_PUBLIC_NEW_APP_URL || 'https://betaazhar.vercel.app';

export const BetaBanner = () => {
  const t = useTranslations('components.layout.betaBanner');

  return (
    <Box bgColor={colors.primary.regular} w={'100%'}>
      <Container maxW={'container.xl'} py={2}>
        <HStack justifyContent={'center'} spacing={2} flexWrap={'wrap'}>
          <HiOutlineSparkles color={colors.white} size={16} />
          <Text color={colors.white} fontSize={13} fontWeight={'medium'}>
            {t('message')}
          </Text>
          <ChakraLink
            color={colors.white}
            fontSize={13}
            fontWeight={'bold'}
            href={NEW_APP_URL}
            isExternal
            textDecoration={'underline'}
          >
            {t('cta')}
          </ChakraLink>
        </HStack>
      </Container>
    </Box>
  );
};
