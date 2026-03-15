import chaptersData from '../data/chapters.json';
import kuralsData from '../data/kurals.json';

// Flatten the deeply nested chapter structure
export const getAllChapters = () => {
  const chaptersList = [];
  
  if (!chaptersData || !chaptersData[0] || !chaptersData[0].section || !chaptersData[0].section.detail) {
    return [];
  }

  const sections = chaptersData[0].section.detail;
  
  sections.forEach((section) => {
    const sectionName = section.name; // e.g. அறத்துப்பால்
    if (section.chapterGroup && section.chapterGroup.detail) {
      section.chapterGroup.detail.forEach((group) => {
        const groupName = group.name; // e.g. பாயிரவியல்
        if (group.chapters && group.chapters.detail) {
          group.chapters.detail.forEach((chapter) => {
            chaptersList.push({
              ...chapter,
              sectionName,
              groupName
            });
          });
        }
      });
    }
  });

  return chaptersList;
};

export const getChapterById = (chapterId) => {
  const chapters = getAllChapters();
  return chapters.find(ch => ch.number === parseInt(chapterId, 10));
};

export const getAllKurals = () => {
  return kuralsData?.kural || [];
};

export const getKuralsByChapter = (chapterId) => {
  const chapter = getChapterById(chapterId);
  if (!chapter) return [];
  
  const allKurals = getAllKurals();
  return allKurals.filter(k => k.Number >= chapter.start && k.Number <= chapter.end);
};

export const getKuralById = (kuralId) => {
  const allKurals = getAllKurals();
  return allKurals.find(k => k.Number === parseInt(kuralId, 10));
};

export const getRandomKural = () => {
  const allKurals = getAllKurals();
  if (!allKurals.length) return null;
  const randomIndex = Math.floor(Math.random() * allKurals.length);
  return allKurals[randomIndex];
};

export const searchKurals = (term) => {
  if (!term) return [];
  const lowerTerm = term.toLowerCase();
  
  const results = {
    kurals: [],
    chapters: []
  };

  const kurals = getAllKurals();
  results.kurals = kurals.filter(k => 
    k.Number.toString() === lowerTerm ||
    (k.Line1 && k.Line1.includes(lowerTerm)) ||
    (k.Line2 && k.Line2.includes(lowerTerm)) ||
    (k.explanation && k.explanation.toLowerCase().includes(lowerTerm)) ||
    (k.mv && k.mv.includes(lowerTerm))
  );

  const chapters = getAllChapters();
  results.chapters = chapters.filter(c => 
    c.name.includes(lowerTerm) || 
    (c.translation && c.translation.toLowerCase().includes(lowerTerm))
  );

  return results;
};
