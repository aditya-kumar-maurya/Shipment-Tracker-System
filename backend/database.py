import os
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, declarative_base

# Step 1: Load environment variables
load_dotenv(Path(__file__).with_name(".env"))

# Step 2: Get database URL
DATABASE_URL = os.getenv("DATABASE_URL")

# Step 3: Create database engine
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    connect_args={"sslmode": "require"}
)

# Step 4: Create database session
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Step 5: Create base class for models
Base = declarative_base()


# Step 6: Database session dependency
def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


# Step 7: Test database connection
if __name__ == "__main__":
    try:
        with engine.connect() as connection:

            result = connection.execute(
                text("SELECT COUNT(*) FROM shipments")
            )

            print("Database connected successfully!")
            print("Total Shipments:", result.scalar())

    except Exception as e:
        print("Database connection failed:", e)