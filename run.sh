#!/bin/bash

rm -rf allure-*
rm -rf history

npm test
npm run allure:generate
mv allure-report/history ./history
rm -rf allure-* 

FAIL=true npm test
mv ./history allure-results/
npm run allure:generate
mv allure-report/history ./history
rm -rf allure-*

FAIL=true npm test
mv ./history allure-results/
npm run allure:generate
mv allure-report/history ./history
rm -rf allure-*

npm test
mv ./history allure-results/
npm run allure:generate
mv allure-report/history ./history
rm -rf allure-*

FAIL=true npm test
mv ./history allure-results/
npm run allure
