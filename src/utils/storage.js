
// Утилиты для работы с хранилищем портфолио
export const PortfolioStorage = {
  // Добавьте проверку на доступность localStorage
  isLocalStorageAvailable: () => {
    try {
      const test = 'test';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  },

  getPortfolios: () => {
    if (!PortfolioStorage.isLocalStorageAvailable()) {
      console.warn('localStorage не доступен');
      return [];
    }
    const portfolios = localStorage.getItem('portfolios');
    return portfolios ? JSON.parse(portfolios) : [];
  },

  // Получить все портфолио
  getPortfolios: () => {
    const portfolios = localStorage.getItem('portfolios');
    return portfolios ? JSON.parse(portfolios) : [];
  },

  // Сохранить все портфолио
  savePortfolios: (portfolios) => {
    localStorage.setItem('portfolios', JSON.stringify(portfolios));
  },

  // Создать новое портфолио
  createPortfolio: (name = 'Новое портфолио') => {
    const portfolios = PortfolioStorage.getPortfolios();
    const newPortfolio = {
      id: Date.now().toString(),
      name: name,
      images: [],
      design: {
        backgroundColor: '#ffffff',
        textColor: '#000000',
        layout: 'grid',
        fontFamily: 'Arial',
        title: name
      },
      createdAt: new Date().toISOString(),
      isActive: true
    };
    
    portfolios.push(newPortfolio);
    PortfolioStorage.savePortfolios(portfolios);
    return newPortfolio;
  },

  // Получить активное портфолио
  getActivePortfolio: () => {
    const portfolios = PortfolioStorage.getPortfolios();
    return portfolios.find(p => p.isActive) || PortfolioStorage.createPortfolio();
  },

  // Установить активное портфолио
  setActivePortfolio: (portfolioId) => {
    const portfolios = PortfolioStorage.getPortfolios();
    const updatedPortfolios = portfolios.map(p => ({
      ...p,
      isActive: p.id === portfolioId
    }));
    PortfolioStorage.savePortfolios(updatedPortfolios);
  },

  // Обновить дизайн портфолио
  updatePortfolioDesign: (portfolioId, design) => {
    const portfolios = PortfolioStorage.getPortfolios();
    const updatedPortfolios = portfolios.map(p => 
      p.id === portfolioId ? { ...p, design } : p
    );
    PortfolioStorage.savePortfolios(updatedPortfolios);
  },

  // Добавить фото в портфолио
  addImagesToPortfolio: (portfolioId, images) => {
    const portfolios = PortfolioStorage.getPortfolios();
    const updatedPortfolios = portfolios.map(p => 
      p.id === portfolioId ? { ...p, images: [...p.images, ...images] } : p
    );
    PortfolioStorage.savePortfolios(updatedPortfolios);
  },

  // Удалить фото из портфолио
  removeImageFromPortfolio: (portfolioId, imageIndex) => {
    const portfolios = PortfolioStorage.getPortfolios();
    const updatedPortfolios = portfolios.map(p => 
      p.id === portfolioId ? { 
        ...p, 
        images: p.images.filter((_, index) => index !== imageIndex) 
      } : p
    );
    PortfolioStorage.savePortfolios(updatedPortfolios);
  },

  // Очистить все фото портфолио
  clearPortfolioImages: (portfolioId) => {
    const portfolios = PortfolioStorage.getPortfolios();
    const updatedPortfolios = portfolios.map(p => 
      p.id === portfolioId ? { ...p, images: [] } : p
    );
    PortfolioStorage.savePortfolios(updatedPortfolios);
  }
};