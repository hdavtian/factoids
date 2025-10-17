package com.harmadavtian.store.factoidsapi.factoid;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/factoids")
@RequiredArgsConstructor
public class FactoidController {

    private final FactoidService service;

    // GET /api/factoids?page=0&size=10&sort=title,asc
    @GetMapping
    public Page<Factoid> list(Pageable pageable) {
        return service.list(pageable);
    }

    // GET /api/factoids/{id}
    @GetMapping("/{id}")
    public Factoid get(@PathVariable Long id) {
        return service.get(id);
    }

    // POST /api/factoids
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Factoid create(@Valid @RequestBody Factoid body) {
        return service.create(body);
    }

    // PUT /api/factoids/{id}
    @PutMapping("/{id}")
    public Factoid update(@PathVariable Long id, @Valid @RequestBody Factoid body) {
        return service.update(id, body);
    }

    // DELETE /api/factoids/{id}
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
