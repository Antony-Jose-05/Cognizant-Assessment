package com.cognizant.ormlearn.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cognizant.ormlearn.model.Stock;
import com.cognizant.ormlearn.repository.StockRepository;

@Service
public class StockService {
    private final StockRepository stockRepository;

    public StockService(StockRepository stockRepository) {
        this.stockRepository = stockRepository;
    }

    @Transactional(readOnly = true)
    public List<Stock> getFacebookSeptember2019(LocalDate from, LocalDate to) {
        return stockRepository.findByCodeAndDateBetweenOrderByDateAsc("FB", from, to);
    }

    @Transactional(readOnly = true)
    public List<Stock> getGoogleAbove1250() {
        return stockRepository.findByCodeAndCloseGreaterThanOrderByDateAsc("GOOGL", 1250.0);
    }

    @Transactional(readOnly = true)
    public List<Stock> getTop3VolumeDays() {
        return stockRepository.findTop3ByOrderByVolumeDesc();
    }

    @Transactional(readOnly = true)
    public List<Stock> getNetflixLowestDays() {
        return stockRepository.findTop3ByCodeOrderByCloseAsc("NFLX");
    }
}
