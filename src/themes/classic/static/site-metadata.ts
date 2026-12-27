interface ISiteMetadataResult {
  siteTitle: string;
  siteUrl: string;
  description: string;
  logo: string;
  navLinks: {
    name: string;
    url: string;
  }[];
}

const getBasePath = () => {
  const baseUrl = import.meta.env.BASE_URL;
  return baseUrl === '/' ? '' : baseUrl;
};

const data: ISiteMetadataResult = {
  siteTitle: 'Nanami Running Page',
  siteUrl: 'https://nanami-0713.github.io/running_page',
  logo: 'https://avatars.githubusercontent.com/u/312767031?v=4',
  description: 'Personal running page',
  navLinks: [
    {
      name: 'Summary',
      url: `${getBasePath()}/summary`,
    },
    {
      name: 'GitHub',
      url: 'https://github.com/nanami-0713',
    },
    {
      name: 'About',
      url: 'https://github.com/nanami-0713/running_page',
    },
  ],
};

export default data;
