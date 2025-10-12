//make a database for testing!
//Everytime we run tests, clean up data
//We must call request like we do with Postman
/**
 * How to open prisma studion on "TEST" database?
 * npx dotenv -e .env.test -- prisma studio 
 * How to open prisma studion on "DEV" database?
 * npx dotenv -e .env -- prisma studio 
 */
import {Test} from '@nestjs/testing'
import { AppModule } from '../src/app.module'
import { INestApplication, ValidationPipe } from '@nestjs/common'
import { PrismaService } from '../src/prisma/prisma.service'
import * as pactum from 'pactum'

const PORT = 3000
describe('App EndToEnd tests',()=>{
  let app: INestApplication
  let prismaService: PrismaService
  beforeAll(async () => {
    const appModule = await Test.createTestingModule({
      imports: [AppModule]
    }).compile()
    app = appModule.createNestApplication()
    app.useGlobalPipes(new ValidationPipe)
    await app.init()
    await app.listen(PORT)
    prismaService = app.get(PrismaService)
    await prismaService.cleanDatabase()
    pactum.request.setBaseUrl(`http:\\localhost:${PORT}`)
  })

  describe('Test Authentication',()=>{
    describe('Register',()=>{
      it('should show error with empty email', () => {
        return pactum.spec()
        .post(`/auth/register`)
        .withBody({
          email: '',
          password: 'a12345'
        })
        .expectStatus(400)
        // .inspect()
      })

      it('should show error with invalid email format', () => {
        return pactum.spec()
        .post(`/auth/register`)
        .withBody({
          email: 'testemail01@gmail', // invalid email format
          password: 'a12345'
        })
        .expectStatus(400)
        // .inspect()
      })

      it('should show error IF password is empty', () => {
        return pactum.spec()
        .post(`/auth/register`)
        .withBody({
          email: 'testemail01@gmail.com', // invalid email format
          password: ''
        })
        .expectStatus(400)
        // .inspect()
      })
      //In many testcase

      it('should Register', () => {
        return pactum.spec()
        .post(`/auth/register`)
        .withBody({
          email: 'testemail01@gmail.com',
          password: 'a12345'
        })
        .expectStatus(201)
      })
      describe('Login',()=>{
        describe('should login',()=>{
          return pactum.spec()
                .post(`/auth/register`)
                .withBody({
                  email: 'testemail01@gmail.com',
                  password: 'a12345'
                })
                .expectStatus(201) 
                // .inspect()
                .stores('accessToken', "accessToken")
        })
      })
    
      describe('User',()=>{
        describe('should get detail user',()=>{
          it('should get detail user', () => {

            return pactum.spec()
                  .post(`/users/me`)
                  .withHeaders({
                    Authorization: 'Bearer ${accessToken}'
                  })
                  .expectStatus(200) 
                  .inspect()
          })
        })
      })
      describe("Note", () => {
        describe('Insert Note', () => {

        })
        describe('Get all Note', () => {
          
        })
        describe('Get Note by Id', () => {
          
        })
        describe('Delete Note by Id', () => {
          
        })
      })
    })
  })

  afterAll(async () => {
    app.close()
  })
  it.todo('should PASS hahaha')
})
