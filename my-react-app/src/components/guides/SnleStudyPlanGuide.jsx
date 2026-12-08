import React from 'react';
import GuideArticle from './GuideArticle.jsx';
import { useCopy } from '../../i18n';
import guidesCopy from '../../i18n/copy/guides.js';

const SnleStudyPlanGuide = () => <GuideArticle guide={useCopy(guidesCopy).snleStudyPlan} />;

export default SnleStudyPlanGuide;
