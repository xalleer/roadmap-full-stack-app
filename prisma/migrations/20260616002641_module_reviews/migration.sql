-- CreateEnum
CREATE TYPE "ModuleProgressStatus" AS ENUM ('not_started', 'in_review', 'needs_work', 'passed');

-- CreateEnum
CREATE TYPE "ReviewStatus" AS ENUM ('open', 'needs_work', 'passed');

-- CreateEnum
CREATE TYPE "ReviewMessageRole" AS ENUM ('user', 'assistant');

-- CreateEnum
CREATE TYPE "ReviewMessageKind" AS ENUM ('submission', 'answer', 'questions', 'assessment', 'message');

-- AlterTable
ALTER TABLE "RoadmapModule" ADD COLUMN     "detailMarkdown" TEXT NOT NULL DEFAULT '';

-- CreateTable
CREATE TABLE "ModuleProgress" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,
    "status" "ModuleProgressStatus" NOT NULL DEFAULT 'not_started',
    "bestScore" INTEGER,
    "completedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ModuleProgress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ModuleSubmission" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,
    "explanation" TEXT NOT NULL DEFAULT '',
    "code" TEXT NOT NULL DEFAULT '',
    "linksJson" JSONB,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ModuleSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReviewConversation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,
    "status" "ReviewStatus" NOT NULL DEFAULT 'open',
    "lastScore" INTEGER,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ReviewConversation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReviewMessage" (
    "id" TEXT NOT NULL,
    "conversationId" TEXT NOT NULL,
    "role" "ReviewMessageRole" NOT NULL,
    "kind" "ReviewMessageKind" NOT NULL DEFAULT 'message',
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ReviewMessage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReviewAssessment" (
    "id" TEXT NOT NULL,
    "conversationId" TEXT NOT NULL,
    "taskScore" INTEGER NOT NULL,
    "moduleScore" INTEGER NOT NULL,
    "verdict" TEXT NOT NULL,
    "strengthsJson" JSONB NOT NULL,
    "gapsJson" JSONB NOT NULL,
    "questionsJson" JSONB NOT NULL,
    "nextStepsJson" JSONB NOT NULL,
    "rawJson" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ReviewAssessment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ModuleProgress_userId_moduleId_key" ON "ModuleProgress"("userId", "moduleId");

-- CreateIndex
CREATE UNIQUE INDEX "ModuleSubmission_userId_moduleId_key" ON "ModuleSubmission"("userId", "moduleId");

-- CreateIndex
CREATE UNIQUE INDEX "ReviewConversation_userId_moduleId_key" ON "ReviewConversation"("userId", "moduleId");

-- AddForeignKey
ALTER TABLE "ModuleProgress" ADD CONSTRAINT "ModuleProgress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ModuleProgress" ADD CONSTRAINT "ModuleProgress_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "RoadmapModule"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ModuleSubmission" ADD CONSTRAINT "ModuleSubmission_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ModuleSubmission" ADD CONSTRAINT "ModuleSubmission_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "RoadmapModule"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReviewConversation" ADD CONSTRAINT "ReviewConversation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReviewConversation" ADD CONSTRAINT "ReviewConversation_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "RoadmapModule"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReviewMessage" ADD CONSTRAINT "ReviewMessage_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES "ReviewConversation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReviewAssessment" ADD CONSTRAINT "ReviewAssessment_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES "ReviewConversation"("id") ON DELETE CASCADE ON UPDATE CASCADE;
