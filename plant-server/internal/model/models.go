package model

import (
	"time"

	"gorm.io/datatypes"
)

type Article struct {
	ID         string    `gorm:"primaryKey;size:64" json:"id"`
	CategoryID string    `gorm:"size:64;index" json:"categoryId"`
	Title      string    `gorm:"size:255" json:"title"`
	Subtitle   string    `gorm:"size:512" json:"subtitle"`
	Author     string    `gorm:"size:128" json:"author"`
	ReadTime   int       `json:"readTime"` // minutes
	Difficulty string    `gorm:"size:32" json:"difficulty"`
	Sunlight   string    `gorm:"size:32" json:"sunlight"`
	Cover      string    `gorm:"size:512" json:"cover"`
	// Content stores structured blocks (JSON). See API contract.
	Content datatypes.JSON `gorm:"type:json" json:"content"`
	// Tags stores array of strings as JSON for client filtering.
	Tags datatypes.JSON `gorm:"type:json" json:"tags"`
	CreatedAt  time.Time `json:"createdAt"`
	UpdatedAt  time.Time `json:"updatedAt"`
}

type Category struct {
	ID        string    `gorm:"primaryKey;size:64" json:"id"`
	Name      string    `gorm:"size:128" json:"name"`
	EnName    string    `gorm:"size:128" json:"enName"`
	ParentID  string    `gorm:"size:64;index" json:"parentId"`
	Icon      string    `gorm:"size:64" json:"icon"`
	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
}

type Sponsor struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Name      string    `gorm:"size:128" json:"name"`
	Amount    string    `gorm:"size:32" json:"amount"`
	Date      time.Time `json:"date"`
	Message   string    `gorm:"size:255" json:"message"`
	CreatedAt time.Time `json:"createdAt"`
}

type Bookmark struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	UserID    uint      `gorm:"index" json:"userId"`
	ArticleID string    `gorm:"size:64;index" json:"articleId"`
	CreatedAt time.Time `json:"createdAt"`
}

type User struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Nickname  string    `gorm:"size:64" json:"nickname"`
	Avatar    string    `gorm:"size:255" json:"avatar"`
	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
}
