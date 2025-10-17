package com.harmadavtian.store.factoidsapi.factoid;

public class FactoidNotFoundException extends RuntimeException {
    public FactoidNotFoundException(Long id) {
        super("Factoid not found: " + id);
    }
}
