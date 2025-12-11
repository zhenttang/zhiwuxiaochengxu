package config

import (
	"os"
	"strconv"

	"github.com/joho/godotenv"
)

// Config holds application configuration.
type Config struct {
	HTTP struct {
		Addr string
	}
	MySQL struct {
		DSN string
	}
	Data struct {
		Dir      string
		AutoSeed bool
	}
}

// Load reads configuration from env (optionally .env).
func Load() (*Config, error) {
	_ = godotenv.Load()

	cfg := &Config{}
	cfg.HTTP.Addr = getenv("HTTP_ADDR", ":8087")
	cfg.MySQL.DSN = getenv("MYSQL_DSN", "root:root@tcp(127.0.0.1:3306)/plant_zen?parseTime=true&charset=utf8mb4&loc=Local")
	cfg.Data.Dir = getenv("DATA_DIR", "../data")
	cfg.Data.AutoSeed = getenvBool("DATA_AUTO_SEED", true)
	return cfg, nil
}

func getenv(key, def string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return def
}

func getenvBool(key string, def bool) bool {
	if v := os.Getenv(key); v != "" {
		if b, err := strconv.ParseBool(v); err == nil {
			return b
		}
	}
	return def
}
