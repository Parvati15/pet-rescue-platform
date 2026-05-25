package com.petrescue.backend.model;

public class Pet {

    private Long id;
    private String name;
    private String breed;
    private String age;
    private String image;

    public Pet() {
    }

    public Pet(Long id, String name, String breed, String age, String image) {
        this.id = id;
        this.name = name;
        this.breed = breed;
        this.age = age;
        this.image = image;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getBreed() {
        return breed;
    }

    public void setBreed(String breed) {
        this.breed = breed;
    }

    public String getAge() {
        return age;
    }

    public void setAge(String age) {
        this.age = age;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }
}
