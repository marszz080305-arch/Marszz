CREATE DATABASE IF NOT EXISTS agama;
USE agama;

CREATE TABLE IF NOT EXISTS houses_of_worship (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type ENUM('Masjid', 'Gereja Kristen', 'Gereja Katolik', 'Pura', 'Vihara', 'Klenteng') NOT NULL,
    religion ENUM('Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Khonghucu') NOT NULL,
    address TEXT NOT NULL,
    leader VARCHAR(255),
    contact VARCHAR(255),
    capacity INT,
    x_coord DECIMAL(10, 8) NOT NULL,
    y_coord DECIMAL(10, 8) NOT NULL,
    lat DECIMAL(10, 8),
    lng DECIMAL(11, 8),
    image_url LONGTEXT,
    description TEXT,
    established_year INT,
    status ENUM('Terverifikasi', 'Proses Validasi') NOT NULL DEFAULT 'Proses Validasi',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS worship_members (
    id VARCHAR(255) PRIMARY KEY,
    worship_id VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    birth_place VARCHAR(255),
    birth_date DATE,
    address TEXT,
    occupation VARCHAR(255),
    education VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_worship_members_worship
        FOREIGN KEY (worship_id) REFERENCES houses_of_worship(id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS religious_schools (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type ENUM('Madrasah', 'Sekolah Kristen', 'Sekolah Katolik', 'Pasraman', 'Dhammasekha', 'Nava Dhammasekha') NOT NULL,
    religion ENUM('Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Khonghucu') NOT NULL,
    address TEXT NOT NULL,
    principal VARCHAR(255),
    contact VARCHAR(255),
    accreditation ENUM('A', 'B', 'C', 'Belum Terakreditasi') NOT NULL DEFAULT 'Belum Terakreditasi',
    students_count INT DEFAULT 0,
    teachers_count INT DEFAULT 0,
    x_coord DECIMAL(10, 8) NOT NULL,
    y_coord DECIMAL(10, 8) NOT NULL,
    lat DECIMAL(10, 8),
    lng DECIMAL(11, 8),
    image_url LONGTEXT,
    status ENUM('Aktif', 'Pengajuan Izin', 'Non-Aktif') NOT NULL DEFAULT 'Aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS news_items (
    id VARCHAR(255) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    content TEXT,
    category ENUM('Moderasi Beragama', 'Pendidikan', 'Kegiatan', 'Pengumuman') NOT NULL,
    date DATE NOT NULL,
    author VARCHAR(255),
    image_url LONGTEXT,
    views INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS region_stats (
    id VARCHAR(255) PRIMARY KEY,
    region VARCHAR(255) NOT NULL,
    mosques INT DEFAULT 0,
    christian_churches INT DEFAULT 0,
    catholic_churches INT DEFAULT 0,
    hindu_temples INT DEFAULT 0,
    buddhist_temples INT DEFAULT 0,
    confucian_temples INT DEFAULT 0,
    schools INT DEFAULT 0,
    harmony_index DECIMAL(5, 2) DEFAULT 0.00 CHECK (harmony_index >= 0 AND harmony_index <= 100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin_activities (
    id VARCHAR(255) PRIMARY KEY,
    type ENUM('create', 'edit', 'delete', 'system') NOT NULL,
    target ENUM('worship', 'school', 'news', 'system') NOT NULL,
    message TEXT NOT NULL,
    time VARCHAR(100),
    operator VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS app_settings (
    setting_key VARCHAR(100) PRIMARY KEY,
    setting_value LONGTEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE INDEX idx_houses_of_worship_religion ON houses_of_worship(religion);
CREATE INDEX idx_houses_of_worship_type ON houses_of_worship(type);
CREATE INDEX idx_houses_of_worship_status ON houses_of_worship(status);
CREATE INDEX idx_worship_members_worship_id ON worship_members(worship_id);
CREATE INDEX idx_worship_members_education ON worship_members(education);
CREATE INDEX idx_worship_members_occupation ON worship_members(occupation);
CREATE INDEX idx_religious_schools_religion ON religious_schools(religion);
CREATE INDEX idx_religious_schools_type ON religious_schools(type);
CREATE INDEX idx_religious_schools_accreditation ON religious_schools(accreditation);
CREATE INDEX idx_news_items_category ON news_items(category);
CREATE INDEX idx_news_items_date ON news_items(date);
CREATE INDEX idx_region_stats_region ON region_stats(region);
CREATE INDEX idx_admin_activities_type ON admin_activities(type);
CREATE INDEX idx_admin_activities_target ON admin_activities(target);
CREATE INDEX idx_admin_activities_created_at ON admin_activities(created_at);
