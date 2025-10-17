package com.harmadavtian.store.factoidsapi.factoid;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class FactoidService {

    private final FactoidRepository repo;

    public Page<Factoid> list(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public Factoid get(Long id) {
        return repo.findById(id).orElseThrow(() -> new FactoidNotFoundException(id));
    }

    public Factoid create(Factoid factoid) {
        // id is auto; status defaults to true if not provided in payload
        return repo.save(factoid);
    }

    public Factoid update(Long id, Factoid input) {
        Factoid existing = get(id);
        existing.setTitle(input.getTitle());
        existing.setDescription(input.getDescription());
        existing.setStatus(input.isStatus());
        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
