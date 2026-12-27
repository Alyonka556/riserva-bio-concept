import { useTranslation } from "react-i18next";
import { Leaf, ShieldCheck, TreeDeciduous, Sprout } from "lucide-react";

import {
  AwardsPage,
  AwardsHero,
  AwardsHeroContent,
  AwardsEyebrow,
  AwardsTitle,
  AwardsIntro,
  AwardsSection,
  AwardsSectionTitle,
  AwardsGrid,
  AwardCard,
  AwardCardTitle,
} from "./RiconoscimentiPage.styled";

const values = [
  { key: "nature", Icon: Leaf },
  { key: "transparency", Icon: ShieldCheck },
{ key: "tradition", Icon: TreeDeciduous },
  { key: "simplicity", Icon: Sprout },
] as const;

function RiconoscimentiPage() {
  const { t } = useTranslation();

  return (
    <AwardsPage>
      <AwardsHero>
        <AwardsHeroContent>
          <AwardsEyebrow>{t("awards.eyebrow")}</AwardsEyebrow>

          <AwardsTitle>{t("awards.title")}</AwardsTitle>

          <AwardsIntro>{t("awards.intro")}</AwardsIntro>
        </AwardsHeroContent>
      </AwardsHero>

      <AwardsSection>
        <AwardsSectionTitle>
          {t("awards.principles")}
        </AwardsSectionTitle>

        <AwardsGrid>
          {values.map(({ key, Icon }) => (
            <AwardCard key={key}>
              <Icon
                size={40}
                strokeWidth={1.5}
                color="#667a46"
                aria-hidden="true"
              />

              <AwardCardTitle>
                {t(`awards.${key}`)}
              </AwardCardTitle>
            </AwardCard>
          ))}
        </AwardsGrid>
      </AwardsSection>
    </AwardsPage>
  );
}

export default RiconoscimentiPage;