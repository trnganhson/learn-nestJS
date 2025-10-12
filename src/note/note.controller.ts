import { Controller, Get, UseGuards, Post, Patch, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { MyJwtguard } from 'src/auth/guard';
import { NoteService } from './note.service';
import { GetUser } from 'src/auth/decorator';
import { InsertNoteDTO, UpdateNoteDTO } from './dto';

@UseGuards(MyJwtguard)
@Controller('notes')
export class NoteController {
    constructor(private noteService: NoteService) {}
    @Get()
    getNotes(@GetUser('id') userId: number){
        return this.noteService.getNotes(userId)
    }

    @Get(':id') //exmaple: /notes/123
    getNoteById(@Param('id') noteId: number) {
        return this.noteService.getNoteById(noteId)
    }

    @Post()
    insertNote(
        @GetUser('id') userId: number,
        @Body() insertNoteDTO: InsertNoteDTO
    ) {
        console.log('insert note')
        return this.noteService.insertNote(userId, insertNoteDTO)
    }

    @Patch()
    updateNoteById(
        @Param('id', ParseIntPipe) noteId: number,
        @Body() updateNoteDTO: UpdateNoteDTO
    ) {
        return this.noteService.updateNoteById(noteId, updateNoteDTO)
    }

    @Delete()
    deleteNoteById(@Param('id',ParseIntPipe) noteId: number) {
        return this.deleteNoteById(noteId)
    }
    //Now we test this API using POSTMAN first
}
